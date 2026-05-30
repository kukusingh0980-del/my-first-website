import os
import sqlite3
from datetime import datetime
from pathlib import Path

from flask import (
    Flask,
    flash,
    g,
    redirect,
    render_template,
    request,
    send_from_directory,
    session,
    url_for,
)
from werkzeug.security import check_password_hash, generate_password_hash


BASE_DIR = Path(__file__).resolve().parent
DATABASE_DIR = BASE_DIR / "database"
DB_PATH = DATABASE_DIR / "techcars.db"
LEGACY_DB_PATH = BASE_DIR / "techcars.db"
TEMPLATE_DIR = BASE_DIR / "templates"
STATIC_DIR = BASE_DIR / "static"

app = Flask(__name__, template_folder=str(TEMPLATE_DIR), static_folder=str(STATIC_DIR))
app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "dev-secret-change-me")


def ensure_database_path() -> None:
    DATABASE_DIR.mkdir(parents=True, exist_ok=True)
    if LEGACY_DB_PATH.exists() and not DB_PATH.exists():
        LEGACY_DB_PATH.replace(DB_PATH)


def get_db() -> sqlite3.Connection:
    ensure_database_path()
    if "db" not in g:
        g.db = sqlite3.connect(DB_PATH)
        g.db.row_factory = sqlite3.Row
    return g.db


def init_db() -> None:
    db = get_db()
    db.executescript(
        """
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            full_name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            full_name TEXT NOT NULL,
            email TEXT NOT NULL,
            subject TEXT,
            message TEXT NOT NULL,
            created_at TEXT NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS newsletter_subscribers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL UNIQUE,
            created_at TEXT NOT NULL
        );
        """
    )
    db.commit()


@app.teardown_appcontext
def close_db(_: object) -> None:
    db = g.pop("db", None)
    if db is not None:
        db.close()


def get_current_user() -> sqlite3.Row | None:
    user_id = session.get("user_id")
    if not user_id:
        return None

    return get_db().execute(
        "SELECT id, full_name, email FROM users WHERE id = ?",
        (user_id,),
    ).fetchone()


@app.context_processor
def inject_template_context() -> dict:
    return {"current_user": get_current_user()}


def now_iso() -> str:
    return datetime.utcnow().isoformat(timespec="seconds")


@app.route("/styles/<path:filename>")
def styles(filename: str):
    return send_from_directory(STATIC_DIR / "styles", filename)


@app.route("/scripts/<path:filename>")
def scripts(filename: str):
    return send_from_directory(STATIC_DIR / "scripts", filename)


@app.route("/assets/<path:filename>")
def assets(filename: str):
    return send_from_directory(STATIC_DIR / "assets", filename)


@app.route("/")
def index_page():
    return render_template("index.html")


@app.route("/about")
def about_page():
    return render_template("about.html")


@app.route("/brand")
def brand_page():
    return render_template("brand.html")


@app.route("/details")
def details_page():
    return render_template("details.html")


@app.route("/login", methods=["GET", "POST"])
def login_page():
    if request.method == "GET":
        return render_template("login.html")

    email = request.form.get("email", "").strip().lower()
    password = request.form.get("password", "")

    if not email or not password:
        flash("Email and password are required.", "danger")
        return redirect(url_for("login_page"))

    user = get_db().execute(
        "SELECT id, full_name, email, password_hash FROM users WHERE email = ?",
        (email,),
    ).fetchone()

    if not user or not check_password_hash(user["password_hash"], password):
        flash("Invalid email or password.", "danger")
        return redirect(url_for("login_page"))

    session["user_id"] = user["id"]
    flash(f"Welcome back, {user['full_name']}!", "success")
    return redirect(url_for("index_page"))


@app.route("/signup", methods=["GET", "POST"])
def signup_page():
    if request.method == "GET":
        return render_template("signup.html")

    full_name = request.form.get("full_name", "").strip()
    email = request.form.get("email", "").strip().lower()
    password = request.form.get("password", "")

    if len(full_name) < 2:
        flash("Please enter your full name.", "danger")
        return redirect(url_for("signup_page"))

    if "@" not in email or "." not in email:
        flash("Please enter a valid email address.", "danger")
        return redirect(url_for("signup_page"))

    if len(password) < 6:
        flash("Password must be at least 6 characters.", "danger")
        return redirect(url_for("signup_page"))

    db = get_db()
    try:
        cursor = db.execute(
            """
            INSERT INTO users (full_name, email, password_hash, created_at)
            VALUES (?, ?, ?, ?)
            """,
            (full_name, email, generate_password_hash(password), now_iso()),
        )
        db.commit()
    except sqlite3.IntegrityError:
        flash("That email is already registered. Please sign in.", "danger")
        return redirect(url_for("signup_page"))

    session["user_id"] = cursor.lastrowid
    flash("Account created successfully.", "success")
    return redirect(url_for("index_page"))


@app.route("/logout")
def logout():
    session.clear()
    flash("Signed out successfully.", "info")
    return redirect(url_for("index_page"))


@app.route("/contact", methods=["GET", "POST"])
def contact_page():
    if request.method == "GET":
        return render_template("contact.html")

    full_name = request.form.get("full_name", "").strip()
    email = request.form.get("email", "").strip().lower()
    subject = request.form.get("subject", "").strip()
    message = request.form.get("message", "").strip()

    if not full_name or not email or not message:
        flash("Name, email, and message are required.", "danger")
        return redirect(url_for("contact_page"))

    get_db().execute(
        """
        INSERT INTO contacts (user_id, full_name, email, subject, message, created_at)
        VALUES (?, ?, ?, ?, ?, ?)
        """,
        (
            session.get("user_id"),
            full_name,
            email,
            subject,
            message,
            now_iso(),
        ),
    )
    get_db().commit()

    flash("Message sent. Our concierge will contact you shortly.", "success")
    return redirect(url_for("contact_page"))


@app.route("/newsletter", methods=["POST"])
def newsletter():
    email = request.form.get("email", "").strip().lower()
    if not email:
        flash("Please enter an email address.", "danger")
        return redirect(request.referrer or url_for("index_page"))

    db = get_db()
    try:
        db.execute(
            "INSERT INTO newsletter_subscribers (email, created_at) VALUES (?, ?)",
            (email, now_iso()),
        )
        db.commit()
        flash("Subscribed successfully.", "success")
    except sqlite3.IntegrityError:
        flash("This email is already subscribed.", "info")

    return redirect(request.referrer or url_for("index_page"))


@app.route("/favicon.ico")
def favicon():
    return ("", 204)


with app.app_context():
    init_db()


if __name__ == "__main__":
    app.run(debug=True)
