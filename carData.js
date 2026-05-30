const carData = {
    // BMW 1-10
    1: {
        id: 1, brand: "bmw", name: "BMW X1",
        img: ["https://www.usnews.com/object/image/00000192-49a0-dc18-a5b7-5bfd84ed0000/p90509733-2.jpeg?update-time=1727812109157&size=responsiveGallery&format=webp", "https://img-ik.cars.co.za/news-site-za/images/2023/06/x1-2.jpg?tr=w-1200,h-800"],
        video: "./assets/videos/car5.mp4",
        top: "219 km/h", eng: "1.5L 3 Cylinder Turbo", price: "₹50.60 Lakh",
        review: "The BMW X1 is a refined compact luxury SUV offering a sporty driving experience and practical space.",
        features: ["Panoramic Sunroof", "Wireless Apple CarPlay", "LED Headlights", "Premium Audio", "Driving Modes", "5-Star Safety", "All-wheel-drive", "Spacious Cabin", "Premium Audio"], torque: "230 Nm", bhp: "131 bhp", transmission: "7-Speed DCT"
    },
    2: {
        id: 2, brand: "bmw", name: "BMW M3 ",
        img: ["https://media.ed.edmunds-media.com/bmw/m3/2026/oem/2026_bmw_m3_sedan_competition-xdrive_fq_oem_1_1600.jpg", "https://tse1.mm.bing.net/th/id/OIP.jsc1CxnWy6-dBF624HVy6gHaEo?w=768&h=480&rs=1&pid=ImgDetMain&o=7&rm=3"],
        video: "./assets/videos/car6.mp4",
        top: "290 km/h", eng: "3.0L Twin-Turbo Inline-6", price: "₹1.45 Crore",
        review: "The benchmark for performance sedans, offering blistering speed combined with four-door practicality.",
        features: ["M xDrive", "Carbon Seats", "Active Differential", "Drift Analyzer"], torque: "650 Nm", bhp: "503 bhp", transmission: "8-Speed M Steptronic"
    },
    3: {
        id: 3, brand: "bmw", name: "BMW X5",
        img: ["https://hips.hearstapps.com/hmg-prod/images/p90495464-1677001974.jpg", "https://hips.hearstapps.com/hmg-prod/images/p90495475-1677001974.jpg?crop=0.719xw:0.607xh;0.197xw,0.309xh&resize=1200:*"],
video: "./assets/videos/car7.mp4",
        top: "243 km/h", eng: "3.0L Inline-6 Mild Hybrid", price: "₹95.00 Lakh",
        review: "The BMW X5 is a premium luxury SUV that blends strong performance, comfort, and advanced technology. Its powerful engines offer smooth acceleration, while the cabin feels upscale with high-quality materials and modern screens. The ride is refined, spacious, and family-friendly. With confident handling and impressive features, the X5 remains one of the best all-rounders in its segment.",
        features: ["Gesture Control", "7 Airbags", "Adaptive Cruise", "360° Cameras", "Ambient Lighting","Turbo Powertrains","Panoramic Sunroof","Premium Comfort","All-Wheel-Drive","Digital Cockpit"], torque: "520 Nm", bhp: "375 bhp", transmission: "8-Speed Automatic"
    },
    4: {
        id: 4, brand: "bmw", name: "BMW X3",
        img: ["https://www.edmunds.com/assets/m/cs/bltea4126eaf7ed28f9/6671ba527a609d03e8a6d32f/2025_BMW_X3_front_three_quarter_1600.jpg", "https://www.edmunds.com/assets/m/cs/blt33dbab11c8da00c8/6671ba5346a037c42da29bab/2025_BMW_X3_rear_1600.jpg"],
video: "./assets/videos/car.mp4",
        top: "240 km/h", eng: "2.0L 4-Cylinder Turbo", price: "₹71.20 Lakh",
        review: "Versatile luxury SUV offering strong performance and everyday usability.",
        features: ["Harman Kardon", "Live Cockpit", "AWD", "Park Assist"], torque: "400 Nm", bhp: "248 bhp", transmission: "8-Speed Steptronic"
    },
    5: {
        id: 5, brand: "bmw", name: "BMW X7",
        img: ["https://hips.hearstapps.com/hmg-prod/images/2025-bmw-x7-101-65d51e47938f4.jpg?crop=0.893xw:0.752xh;0.0240xw,0.233xh&resize=2048:*", "https://hips.hearstapps.com/hmg-prod/images/2025-bmw-x7-102-65d51e46ec4f2.jpg?crop=0.660xw:0.556xh;0.160xw,0.383xh&resize=1200:*"],
video: "./assets/videos/car9.mp4",
        top: "245 km/h", eng: "3.0L Inline-6", price: "₹1.25 Crore",
        review: "The pinnacle of BMW SUVs, offering three rows of unparalleled luxury and presence.",
        features: ["Executive Lounge", "Theatre Screen", "Crystal Controls", "Five-zone AC"], torque: "540 Nm", bhp: "375 bhp", transmission: "8-Speed Sport Auto"
    },
    6: {
        id: 6, brand: "bmw", name: "BMW i4",
        img: ["https://ev-database.org/img/auto/BMW_i4_M50_2024/BMW_i4_M50_2024-01@2x.jpg", "https://hips.hearstapps.com/hmg-prod/images/2025-bmw-i4-m50-xdrive-105-662805b1da691.jpg?crop=0.638xw:0.538xh;0.233xw,0.344xh&resize=1200:*"],
video: "./assets/videos/car.mp4",
        top: "190 km/h", eng: "Electric Motor", price: "₹72.50 Lakh",
        review: "Elegant electric sedan that combines typical BMW driving joy with green tech.",
        features: ["eDrive", "Curved Display", "Fast Charging", "Rear Air Sus"], torque: "430 Nm", bhp: "335 bhp", transmission: "Automatic"
    },
    7: {
        id: 7, brand: "bmw", name: "BMW i7",
        img: ["https://www.goodwood.com/globalassets/.road--racing/road/news/2023/04-apr/bmw-i7/p90500597_highres_the-bmw-i7-m70-xdriv.jpg?rxy=0.5,0.5", "https://media.drive.com.au/obj/tx_q:50,rs:auto:1920:1080:1/driveau/upload/cms/uploads/smfwjmq6xtz9hhpsfryq"],
video: "./assets/videos/car.mp4",
        top: "250 km/h", eng: "Dual Electric Motors", price: "₹2.03 Crore",
        review: "The electric flagship that redefines luxury for the digital age.",
        features: ["Theatre Screen", "Interaction Bar", "Automatic Doors", "Massaging Seats"], torque: "745 Nm", bhp: "536 bhp", transmission: "Single Speed"
    },
    8: {
        id: 8, brand: "bmw", name: "BMW iX",
        img: ["https://images.news18.com/ibnlive/uploads/2021/12/bmw-ix.png", "https://images.cdn.autocar.co.uk/sites/autocar.co.uk/files/images/car-reviews/first-drives/legacy/97-bmw-ix-prototype-ride-2021-hero-rear.jpg"],
video: "./assets/videos/car.mp4",
        top: "200 km/h", eng: "Dual Electric Motors", price: "₹1.21 Crore",
        review: "A futuristic electric SUV with a minimalist sanctuary-like interior.",
        features: ["Poly-Lounge", "Sky Lounge", "Hex Steering", "Recycled Trim"], torque: "630 Nm", bhp: "322 bhp", transmission: "Single Speed"
    },
    9: {
        id: 9, brand: "bmw", name: "BMW M2 CS",
        img: ["https://cdn.motor1.com/images/mgl/wl6ryQ/s3/2026-bmw-m2-cs.jpg", "https://car-images.bauersecure.com/wp-images/3719/bmw-m2-cs-53.jpg"],
video: "./assets/videos/car.mp4",
        top: "280 km/h", eng: "3.0L Twin-Turbo", price: "₹1.30 Crore",
        review: "The ultimate compact performance machine for pure driving enthusiasts.",
        features: ["Carbon Hood", "Cup Tires", "Adaptive Sus", "Alcantara Interior"], torque: "550 Nm", bhp: "450 bhp", transmission: "7-Speed DCT"
    },
    10: {
        id: 10, brand: "bmw", name: "BMW M5 Competition",
        img: ["https://imgd.aeplcdn.com/1920x1080/n/cw/ec/192747/m5-exterior-left-front-three-quarter.jpeg?isig=0&q=80&q=80", "https://www.topgear.com/sites/default/files/2024/06/BMW_M5_Limousine-0011.jpg"],
video: "./assets/videos/car.mp4",
        top: "305 km/h", eng: "4.4L V8 Twin-Turbo", price: "₹2.01 Crore",
        review: "A super sedan that dominates both the highway and the racetrack.",
        features: ["M xDrive", "V8 Engine", "Exhaust Valves", "Carbon Roof"], torque: "750 Nm", bhp: "617 bhp", transmission: "8-Speed M Steptronic"
    },

    // Audi 11-20
    11: {
        id: 11, brand: "audi", name: "Audi A3",
        img: ["https://www.autotriti.gr/img/times/jpeg/Audi-A3-SB-times-2024.jpg", "https://media.drive.com.au/obj/tx_q:50,rs:auto:1920:1080:1/driveau/upload/cms/uploads/7b6dba98-c798-53a7-97d9-593038550000"],
video: "./assets/videos/car.mp4",
        top: "225 km/h", eng: "1.4L Turbo Petrol", price: "₹35.00 Lakh",
        review: "Refined compact sedan offering luxury and efficiency in a neat package.",
        features: ["Virtual Cockpit", "MMI Touch", "Matrix LED", "Park Assist"], torque: "250 Nm", bhp: "148 bhp", transmission: "7-Speed S-Tronic"
    },
    12: {
        id: 12, brand: "audi", name: "Audi A4",
        img: ["https://images.autox.com/uploads/2020/12/2021-Audi-A4-facelift-launcing-on-5th-January.jpg", "https://hips.hearstapps.com/hmg-prod/images/2022-audi-a4-f-mmp-2-1621027796.jpg?crop=1xw:0.8436297563061137xh;center,top&resize=1200:*"],
        video: "./assets/videos/car.mp4",
        top: "241 km/h", eng: "2.0L Turbo", price: "₹47.00 Lakh",
        review: "Balanced luxury sedan known for technology and serene ride quality.",
        features: ["Quattro", "Soft Sus", "Sunroof", "Electric Seats"], torque: "320 Nm", bhp: "190 bhp", transmission: "7-Speed DSG"
    },
    13: {
        id: 13, brand: "audi", name: "Audi A6",
        img: ["https://www.razaoautomovel.com/wp-content/uploads/2025/03/Audi-A6-Avant-2025-01.webp", "https://www.wyborkierowcow.pl/wp-content/uploads/2025/03/audi-a6-cennik-2025-dynamika.jpg"],
        video: "./assets/videos/car.mp4",
        top: "250 km/h", eng: "2.0L TFSI", price: "₹61.00 Lakh",
        review: "Executive sedan with a tech-forward cabin and effortless performance.",
        features: ["Bang & Olufsen", "Ambient Light", "Matrix Beam", "4-Zone AC"], torque: "370 Nm", bhp: "241 bhp", transmission: "7-Speed S-Tronic"
    },
    14: {
        id: 14, brand: "audi", name: "Audi A8L",
        img: ["https://hips.hearstapps.com/hmg-prod/images/a218141-medium-1635867809.jpg?crop=0.777xw:0.655xh;0.115xw,0.209xh&resize=2048:*", "https://hips.hearstapps.com/hmg-prod/images/a218144-medium-1635867803.jpg?crop=0.741xw:0.678xh;0.0830xw,0.169xh&resize=980:*"],
        video: "./assets/videos/car.mp4",
        top: "250 km/h", eng: "3.0L V6 Mild Hybrid", price: "₹1.60 Crore",
        review: "The pinnacle of Audi luxury, offering first-class rear seat comfort.",
        features: ["Rear Relaxation", "OLED Tailgate", "Foot Massager", "Valcona Leather"], torque: "500 Nm", bhp: "335 bhp", transmission: "8-Speed Tiptronic"
    },
    15: {
        id: 15, brand: "audi", name: "Audi Q3",
        img: ["https://uploads.audi-mediacenter.com/system/production/media/83705/images/4ff7f06d73d84f673fddc0dbb87be8ed3ce13a2c/A1911586_web_2880.jpg?1698390664", "https://uploads.audi-mediacenter.com/system/production/media/83708/images/f8c483ee5b60232c535582f1364590f77bb81583/A1911589_web_2880.jpg?1698390695"],
        video: "./assets/videos/car.mp4",
        top: "222 km/h", eng: "2.0L TFSI", price: "₹45.00 Lakh",
        review: "Compact SUV that packs big Audi tech into an urban-friendly size.",
        features: ["Quattro AWD", "Panoramic Glass", "Phone Box", "Audi Sound"], torque: "320 Nm", bhp: "187 bhp", transmission: "7-Speed S-Tronic"
    },
    16: {
        id: 16, brand: "audi", name: "Audi Q5",
        img: ["https://images.prismic.io/carwow/Z8F9d57c43Q3gW76_LHD_Audi_Q5_2025_Exterior_6.jpg?auto=format&cs=tinysrgb&fit=max&q=60", "https://www.topgear.com/sites/default/files/2025/03/Q5SB_District_green_metalic006_14850.jpg"],
        video: "./assets/videos/car.mp4",
        top: "240 km/h", eng: "2.0L Turbo", price: "₹65.00 Lakh",
        review: "Versatile luxury SUV that handles every family adventure with ease.",
        features: ["Damper Control", "Virtual Cockpit", "MMI Nav", "Lane Assist"], torque: "370 Nm", bhp: "188 bhp", transmission: "7-Speed S-Tronic"
    },
    17: {
        id: 17, brand: "audi", name: "Audi Q7",
        img: ["https://imgd.aeplcdn.com/1920x1080/n/cw/ec/192279/q7-exterior-right-front-three-quarter-3.jpeg?isig=0&q=80&q=80", "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/192279/q7-exterior-left-rear-three-quarter.jpeg?isig=0&q=80&q=80"],
        video: "./assets/videos/car.mp4",
        top: "250 km/h", eng: "3.0L V6 Turbo", price: "₹85.00 Lakh",
        review: "Spacious 7-seater SUV that blends off-road capability with luxury.",
        features: ["Adaptive Air Sus", "Matrix Headlights", "B&O 3D", "Park Assist Plus"], torque: "500 Nm", bhp: "335 bhp", transmission: "8-Speed Tiptronic"
    },
    18: {
        id: 18, brand: "audi", name: "Audi Q8",
        img: ["https://media.audi.com/is/image/audi/nemo/models/q8/q8/my-2024/stage/Q8_2023_5476-new-crop-L.jpg?width=1440", "https://hips.hearstapps.com/hmg-prod/images/2025-audi-q8-117-66b22cc95516b.jpg?crop=1xw:0.84375xh;center,top&resize=1200:*"],
        video: "./assets/videos/car.mp4",
        top: "250 km/h", eng: "3.0L TFSI", price: "₹1.17 Crore",
        review: "The flagship SUV Coupé that makes a bold statement of design.",
        features: ["Frameless Doors", "HD Matrix", "Contour Light", "Valcona Leather"], torque: "500 Nm", bhp: "335 bhp", transmission: "8-Speed Tiptronic"
    },
    19: {
        id: 19, brand: "audi", name: "Audi e-tron GT",
        img: ["https://hips.hearstapps.com/hmg-prod/images/2025-audi-rs-e-tron-gt-performance-112-689b43bd053dc.jpg?crop=0.732xw:0.549xh;0.104xw,0.263xh&resize=1200:*", "https://hips.hearstapps.com/hmg-prod/images/2025-audi-rs-e-tron-gt-101-6877fc51bd3d2.jpg?crop=0.655xw:0.553xh;0.0845xw,0.243xh&resize=1200:*"],
        video: "./assets/videos/car.mp4",
        top: "245 km/h", eng: "Dual Electric Motors", price: "₹1.72 Crore",
        review: "A masterpiece of emotional design and sustainable performance.",
        features: ["e-tron Sound", "Carbon Roof", "Aero Wheels", "Recycled Trim"], torque: "630 Nm", bhp: "523 bhp", transmission: "2-Speed Automatic"
    },
    20: {
        id: 20, brand: "audi", name: "Audi RS5",
        img: ["https://hips.hearstapps.com/hmg-prod/images/audi-rs5-competition-package-11-1652285182.jpg?crop=0.766xw:0.573xh;0.160xw,0.225xh&resize=1200:*","https://hips.hearstapps.com/hmg-prod/images/audi-rs5-competition-package-9-1652285184.jpg?crop=0.726xw:0.612xh;0.190xw,0.219xh&resize=1200:*"],
        video: "./assets/videos/car.mp4",
        top: "250 km/h", eng: "2.9L V6 Twin-Turbo", price: "₹1.13 Crore",
        review: "The sportback with a racing heart, delivering sharp thrills every time.",
        features: ["RS Exhaust", "Matrix Lights", "Nappa Seats", "Dynamic Ride"], torque: "600 Nm", bhp: "450 bhp", transmission: "8-Speed Tiptronic"
    },

    // Porsche 21-23
    21: {
        id: 21, brand: "porsche", name: "Porsche 911 GT3 RS",
        img: ["https://images.pistonheads.com/nimg/47438/blobid0.jpg", "https://images.pistonheads.com/nimg/47438/blobid1.jpg"],
        video: "./assets/videos/car.mp4",
        top: "318 km/h", eng: "4.0L Naturally Aspirated Flat-6", price: "₹2.75 Crore",
        review: "The purest driving machine ever built, with a soul derived from racing.",
        features: ["PDK", "Swan Neck Wing", "Track Screen", "Chrono Pack"], torque: "470 Nm", bhp: "503 bhp", transmission: "7-Speed PDK"
    },
    22: {
        id: 22, brand: "porsche", name: "Porsche Taycan GTS",
        img: ["https://cdn.prod.website-files.com/5ec85520c4dfff034b036be2/695ef8b760ab33e2e6a547df_2025-Porsche-Taycan-GTS-3-quarter-front-view-hero.webp", "https://cdn.prod.website-files.com/5ec85520c4dfff034b036be2/695efca8c05ada9f219dc390_2025-Porsche-Taycan-GTS-3-three-quarter-rear-view.webp"],
        video: "./assets/videos/car.mp4",
        top: "260 km/h", eng: "Dual Motors", price: "₹2.44 Crore",  
        review: "The Porsche that proves the electric era can still be exciting.",
        features: ["Overboost", "Electric Sound", "Advanced Cockpit", "Performance Battery"], torque: "1050 Nm", bhp: "751 bhp", transmission: "2-Speed (Rear)"
    },
    23: {
        id: 23, brand: "porsche", name: "Porsche Cayenne GTS",
        img: ["https://cylindersi.pl/wp-content/uploads/2025/07/Porsche-Cayenne-GTS-sylwetka-przod.jpg", "https://cylindersi.pl/wp-content/uploads/2025/07/Porsche-Cayenne-GTS-sylwetka-tyl.jpg"],
        video: "./assets/videos/car.mp4",
        top: "270 km/h", eng: "4.0L V8 Twin-Turbo", price: "₹1.93 Crore",
        review: "A sports car heart inside a practical SUV body, uniquely Porsche.",
        features: ["Sport Exhaust", "PASM Sus", "RS Spyder Wheels", "Bucket Seats"], torque: "620 Nm", bhp: "453 bhp", transmission: "8-Speed Tiptronic"
    },

    // Mercedes 24-26
    24: {
        id: 24, brand: "mercedes", name: "Mercedes AMG C63",
        img: ["https://hips.hearstapps.com/hmg-prod/images/2023-mercedes-amg-c63-s-e-performance-113-65d79697a7d32.jpg?crop=1xw:1xh;center,top", "https://hips.hearstapps.com/hmg-prod/images/2023-mercedes-amg-c63-s-e-performance-111-65d79697165e9.jpg?crop=1xw:1xh;center,top"],
        video: "./assets/videos/car24.mp4",
        top: "315 km/h", eng: "4.0L Biturbo V8", price: "₹2.70 Crore",
        review: "Supercar speed for four, with a thunderous V8 and luxury finish.",
        features: ["Drift Mode", "Aero Profile", "AMG Ride Control", "Burmester"], torque: "900 Nm", bhp: "630 bhp", transmission: "9-Speed MCT"
    },
    25: {
        id: 25, brand: "mercedes", name: "Mercedes-Benz S-Class Coupe ",
        img: ["https://media.drive.com.au/obj/tx_q:70,rs:auto:1280:720:1/driveau/private/ca-s3/2014/02/mercedes-benz-s-class-coupe-14-625x344", "https://media.drive.com.au/obj/tx_q:70,rs:auto:1280:720:1/driveau/private/ca-s3/2014/02/mercedes-benz-s-class-coupe-12-625x279"],
        video: "./assets/videos/car25.mp4",
        top: "250 km/h", eng: "3.0L Inline-6 Mild Hybrid", price: "₹1.71 Crore",
        review: "The undisputed benchmark for luxury and innovative safety tech.",
        features: ["Hyperscreen", "Air Body Control", "Digital Light", "Soft Close"], torque: "500 Nm", bhp: "429 bhp", transmission: "9G-Tronic"
    },
    26: {
        id: 26, brand: "mercedes", name: "Mercedes G63 AMG",
        img: ["https://www.largus.fr/images/images/mercedes-amg-g63-edition1-04.jpg", "https://www.largus.fr/images/images/mercedes-amg-g63-edition1-02.jpg"],
        video: "./assets/videos/car26.mp4",
        top: "210 km/h", eng: "Dual Electric Motors", price: "₹1.55 Crore",
        review: "The most aerodynamic car ever made, wrapping EV tech in luxury.",
        features: ["Hyperscreen", "Aero Wheels", "Huge Range", "HEPA Filter"], torque: "855 Nm", bhp: "516 bhp", transmission: "Automatic"
    },

    // Ferrari 27-28
    27: {
        id: 27, brand: "ferrari", name: "Ferrari SF90",
        img: ["https://www.europeanprestige.co.uk/blobs/stock/3/images/d3453974-e050-4922-98ad-69a3dbb90558/1j6a3847.jpg?width=2000&height=1333", "https://www.europeanprestige.co.uk/blobs/stock/3/images/07ced73c-aece-4713-8dd6-574c34acf0ab/1j6a3869.jpg?width=2000&height=1333"],
        video: "./assets/videos/car27.mp4",
        top: "320 km/h", eng: "3.9L Twin-Turbo V8", price: "₹3.76 Crore",
        review: "Bringing back 'La Dolce Vita' with stunning lines and pure V8 power.",
        features: ["8-Speed DCT", "SSC 6.0", "HMI Dash", "Matrix LED"], torque: "760 Nm", bhp: "612 bhp", transmission: "8-Speed DCT"
    },
    28: {
        id: 28, brand: "ferrari", name: "Ferrari Amalfi",
        img: ["https://hips.hearstapps.com/hmg-prod/images/2027-ferrari-amalfi-105-6942e5915345b.jpg?crop=1xw:1xh;center,top", "https://hips.hearstapps.com/hmg-prod/images/2027-ferrari-amalfi-103-6942e591a70de.jpg?crop=1xw:1xh;center,top"],
        video: "./assets/videos/car28.mp4",
        top: "340 km/h", eng: "4.0L V8 + Hybrid Motors", price: "₹7.50 Crore",
        review: "The ultimate hyper-hybrid, delivering near-limitless performance.",
        features: ["Electric AWD", "1000 hp Total", "Carbon Fiber", "Assetto Fiorano"], torque: "800 Nm", bhp: "986 bhp", transmission: "8-Speed DCT"
    },

    // Lamborghini 29-30
    29: {
        id: 29, brand: "lamborghini", name: "Lamborghini Revuelto",
        img: ["https://cdn.motor1.com/images/mgl/XB6VGE/s1/mansory-initiate.webp", "https://cdn.motor1.com/images/mgl/QevJK0/s1/mansory-initiale-lamborghini-revuelto.jpg"],
        video: "./assets/videos/car29.mp4",
        top: "325 km/h", eng: "5.2L Naturally Aspirated V10", price: "₹3.73 Crore",
        review: "An emotional symphony of V10 sound and absolute precision handling.",
        features: ["LDVI AI", "NA V10", "AWD", "Lift System"], torque: "600 Nm", bhp: "631 bhp", transmission: "7-Speed DCT"
    },
    30: {
        id: 30, brand: "lamborghini", name: "Lamborghini Urus",
        img: ["https://stimg.cardekho.com/images/carexteriorimages/930x620/Lamborghini/Urus/10635/1750062675757/exterior-image-164.jpg", "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lamborghini/Urus/10635/1724844423793/rear-left-view-121.jpg"],
        video: "./assets/videos/car30.mp4",
        top: "305 km/h", eng: "4.0L Biturbo V8", price: "₹4.18 Crore",
        review: "The SUV that drives like a supercar, with zero compromises.",
        features: ["Torque Vectoring", "Anima Modes", "Active Roll", "Huge Brakes"], torque: "850 Nm", bhp: "641 bhp", transmission: "8-Speed Automatic"
    },

    // Rolls-Royce 31-33
    31: {
        id: 31, brand: "rolls-royce", name: "Rolls-Royce Phantom",
        img: ["https://m.atcdn.co.uk/vms/media/w980/d945eb9d576348c3824d48dc5fc9abd7.jpg", "https://m.atcdn.co.uk/vms/media/w980/fc01d511811749b2bb32f9b0bf5c4321.jpg"],
        video: "./assets/videos/car31.mp4",
        top: "250 km/h", eng: "6.75L Twin-Turbo V12", price: "₹12.00 Crore",
        review: "The ultimate sanctuary of silence and bespoke luxury.",
        features: ["Magic Carpet", "Gallery Dash", "Shooting Star", "Starlight"], torque: "900 Nm", bhp: "563 bhp", transmission: "8-Speed Automatic"
    },
    32: {
        id: 32, brand: "rolls-royce", name: "Rolls-Royce Ghost",
        img: ["https://etimg.etb2bimg.com/photo/91029567.cms", "https://i.cdn.newsbytesapp.com/images/l41520220422155436.jpeg"],
        video: "./assets/videos/car32.mp4",
        top: "250 km/h", eng: "6.75L Twin-Turbo V12", price: "₹8.00 Crore",
        review: "The most successful Rolls-Royce in history, refined to perfection.",
        features: ["Planar Sus", "AWD", "Ghost Lighting", "Silent Powertrain"], torque: "850 Nm", bhp: "563 bhp", transmission: "8-Speed Automatic"
    },
    33: {
        id: 33, brand: "rolls-royce", name: "Rolls-Royce Cullinan",
        img: ["https://acko-cms.ackoassets.com/Rolls_Royce_Cullinan_Series_II_8f88cb1721.jpg", "https://mediapool.bmwgroup.com/cache/P9/202405/P90549029/P90549029-rolls-royce-cullinan-series-ii-side-profile-599px.jpg"],
        video: "./assets/videos/car33.mp4",
        top: "250 km/h", eng: "6.75L Twin-Turbo V12", price: "₹10.50 Crore",
        review: "Effortless everywhere. The SUV that defines the pinnacle of off-road luxury.",
        features: ["Viewing Suite", "Off-road Mode", "Whisper Quiet", "Individual Seats"], torque: "850 Nm", bhp: "563 bhp", transmission: "8-Speed Automatic"
    }
};

window.carData = carData;