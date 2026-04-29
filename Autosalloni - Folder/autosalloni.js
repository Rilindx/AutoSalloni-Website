// Car Inventory Data
const carInventory = [
    // BMW Cars
    {
        id: 1,
        brand: 'bmw',
        brandName: 'BMW',
        model: 'X5 M',
        year: 2023,
        price: 85000,
        mileage: '15,000 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://img.cdn.dragon2000.net/C3132/U1424/IMG_37536-large.jpg',
        description: 'Luxury SUV with exceptional performance and cutting-edge technology.',
        features: ['M Performance Package', 'Premium Sound System', 'Panoramic Sunroof', 'Advanced Driver Assistance']
    },
    {
        id: 2,
        brand: 'bmw',
        brandName: 'BMW',
        model: '3 Series',
        year: 2023,
        price: 45000,
        mileage: '8,500 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://carsales.pxcrush.net/general/car/spec/S000CVF3.jpg?width=618&height=412&watermark=330910531',
        description: 'The ultimate driving machine with sporty handling and premium comfort.',
        features: ['Sport Package', 'Navigation System', 'Leather Interior', 'LED Headlights']
    },
    {
        id: 3,
        brand: 'bmw',
        brandName: 'BMW',
        model: '5 Series',
        year: 2025,
        price: 9000,
        mileage: '1,000 km',
        fuel: 'Diesel',
        transmission: 'Automatic',
        image: 'https://vehicle-images.dealerinspire.com/351a-11002098/WBA13FK04SCU57047/e4e18f7e6bbc112cc5fc96d91007054d.jpg',
        description: 'Executive sedan combining luxury, technology, and driving dynamics.',
        features: ['Executive Package', 'Gesture Control', 'Wireless Charging', 'Adaptive Suspension']
    },
    {
        id: 4,
        brand: 'bmw',
        brandName: 'BMW',
        model: 'X3',
        year: 2023,
        price: 52000,
        mileage: '9,500 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://cdn.bmwblog.com/wp-content/uploads/2023/03/2025-bmw-x3-renders-03.jpg',
        description: 'Compact luxury SUV with dynamic performance and versatile functionality.',
        features: ['xLine Package', 'BMW Live Cockpit', 'Parking Assistant', 'Comfort Access']
    },
    {
        id: 5,
        brand: 'bmw',
        brandName: 'BMW',
        model: '7 Series',
        year: 2024,
        price: 95000,
        mileage: '3,000 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://content.homenetiol.com/2000292/2224213/0x0/9278d4b710ec4a6e8dfeb583afbf09ac.jpg',
        description: 'Flagship luxury sedan with unparalleled comfort and innovative technology.',
        features: ['Executive Lounge', 'Bowers & Wilkins Sound', 'Gesture Control', 'Laser Headlights']
    },
    {
        id: 6,
        brand: 'bmw',
        brandName: 'BMW',
        model: 'M3 Competition',
        year: 2023,
        price: 78000,
        mileage: '4,500 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://bringatrailer.com/wp-content/uploads/2024/05/2023_bmw_m3-competition-xdrive_2023_bmw_m3-competition-xdrive_895a2b79-6fc8-423a-8097-fa667410ede3-5529nU-75211-75212-scaled.jpg',
        description: 'High-performance sports sedan with M power and precision engineering.',
        features: ['M Competition Package', 'M xDrive', 'M Sport Exhaust', 'Carbon Fiber Trim']
    },
    {
        id: 7,
        brand: 'bmw',
        brandName: 'BMW',
        model: 'X6 M',
        year: 2024,
        price: 92000,
        mileage: '2,800 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://dtm-tuning.com/image/cache/catalog/intercoolers/larte/bmw/x6m_f96_lci/front-skirt-side-ld-bmw-x6m-f96-lci-1000x690.jpg',
        description: 'Sporty SUV coupe with M performance and aggressive styling.',
        features: ['M Competition Package', 'M xDrive', 'M Sport Exhaust', 'Panoramic Sunroof']
    },
    {
        id: 8,
        brand: 'bmw',
        brandName: 'BMW',
        model: 'M4 Competition',
        year: 2024,
        price: 85000,
        mileage: '1,500 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://content.homenetiol.com/2000292/2215091/0x0/e2b2d34dfd2c435b8925e47f147adbea.jpg',
        description: 'Iconic sports coupe with M power and track-focused performance.',
        features: ['M Competition Package', 'M xDrive', 'Carbon Fiber Roof', 'M Sport Seats']
    },
    {
        id: 9,
        brand: 'bmw',
        brandName: 'BMW',
        model: 'XM',
        year: 2024,
        price: 118000,
        mileage: '3,200 km',
        fuel: 'Petrol/Electric',
        transmission: 'Automatic',
        image: 'https://gcdn.polovniautomobili.com/user-images/thumbs/2544/25448728/2ebec8664aff-800x600-dw.jpg',
        description: 'Luxury SUV with cutting-edge technology and sustainable performance.',
        features: ['BMW iDrive 8', 'Panoramic Sunroof', 'BMW Live Cockpit', 'Fast Charging']
    },

    // Mercedes-Benz Cars
    {
        id: 10,
        brand: 'mercedes',
        brandName: 'Mercedes-Benz',
        model: 'S-Class',
        year: 2025,
        price: 150000,
        mileage: '00 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://vehicle-images.dealerinspire.com/bf2c-110012062/W1K6G8CB4SA325562/a06926e77ed870fe252a1841f4ea8b06.jpg',
        description: 'The pinnacle of luxury and innovation in automotive engineering.',
        features: ['AMG Line', 'Burmester Sound System', 'Magic Body Control', 'MBUX System']
    },
    {
        id: 11,
        brand: 'mercedes',
        brandName: 'Mercedes-Benz',
        model: 'GLE',
        year: 2023,
        price: 75000,
        mileage: '18,000 km',
        fuel: 'Diesel',
        transmission: 'Automatic',
        image: 'https://s1.cdn.autoevolution.com/images/news/gallery/2023-mercedes-gle-coupe-rendering-suggests-that-not-all-german-suvs-are-turning-ugly_1.jpg',
        description: 'Luxury SUV with exceptional comfort and advanced technology.',
        features: ['AMG Styling', 'Air Suspension', '360° Camera', 'Premium Package']
    },
    {
        id: 12,
        brand: 'mercedes',
        brandName: 'Mercedes-Benz',
        model: 'C-Class',
        year: 2023,
        price: 55000,
        mileage: '10,000 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://product-detail-www-opennext.snc-prod.aws.cinch.co.uk/_next/image?url=https%3A%2F%2Feu.cdn.autosonshow.tv%2F6405%2F15712%2FKW73VHF%2Fe01_md.jpg&w=3840&q=75',
        description: 'Compact luxury sedan with sophisticated design and technology.',
        features: ['AMG Line', 'Digital Cockpit', 'MBUX Navigation', 'Premium Plus Package']
    },
    {
        id: 13,
        brand: 'mercedes',
        brandName: 'Mercedes-Benz',
        model: 'E-Class',
        year: 2025,
        price: 110000,
        mileage: '500 km',
        fuel: 'Diesel',
        transmission: 'Automatic',
        image: 'https://vehicle-images.dealerinspire.com/8f24-11001117/W1KLF4HB1SA110213/f03671cfc86b80d4657716df94650941.jpg',
        description: 'Executive sedan combining elegance, technology, and driving pleasure.',
        features: ['AMG Styling', 'MBUX System', 'Multibeam LED', 'Air Body Control']
    },
    {
        id: 14,
        brand: 'mercedes',
        brandName: 'Mercedes-Benz',
        model: 'GLC',
        year: 2023,
        price: 58000,
        mileage: '13,000 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://vehicle-images.dealerinspire.com/e8f0-11000883/W1NKM4HB3PF060199/d210069441b1c4b5026aa9cabbcdb009.jpg',
        description: 'Versatile SUV with dynamic design and advanced connectivity.',
        features: ['AMG Line', 'MBUX Navigation', '360° Camera', 'Comfort Package']
    },
    {
        id: 15,
        brand: 'mercedes',
        brandName: 'Mercedes-Benz',
        model: 'AMG GT63',
        year: 2023,
        price: 145000,
        mileage: '2,500 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://www.pcarmarket.com/static/media/uploads/galleries/photos/uploads/galleries/46489-white-mercedes/.thumbnails/T_Rueby_02.webp/T_Rueby_02-tiny-1200x0.webp',
        description: 'High-performance sports car with AMG engineering excellence.',
        features: ['AMG Performance Package', 'Carbon Ceramic Brakes', 'AMG Exhaust', 'Track Package']
    },
    {
        id: 16,
        brand: 'mercedes',
        brandName: 'Mercedes-Benz',
        model: 'G-Class',
        year: 2024,
        price: 180000,
        mileage: '1,800 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://www.exoticshunter.com/imagetag/679/main/l/Used-2024-Mercedes-Benz-G63-AMG-w-Manufaktur-Interior-Plus-Matte-Paint-+-Night-Pack-Magno-1719267802.jpg',
        description: 'Iconic luxury off-road vehicle with legendary capability and premium comfort.',
        features: ['AMG Line', 'Burmester Sound System', '360° Camera', 'Off-Road Package']
    },
    {
        id: 17,
        brand: 'mercedes',
        brandName: 'Mercedes-Benz',
        model: 'EQS',
        year: 2024,
        price: 120000,
        mileage: '2,100 km',
        fuel: 'Electric',
        transmission: 'Automatic',
        image: 'https://media.autoexpress.co.uk/image/private/s--X-WVjvBW--/f_auto,t_content-image-full-desktop@1/v1712762091/autoexpress/2024/04/Mercedes%20EQS%20facelift%20reveal%202024.jpg',
        description: 'All-electric luxury sedan with revolutionary design and advanced technology.',
        features: ['MBUX Hyperscreen', 'Burmester Sound System', 'Panoramic Sunroof', 'Fast Charging']
    },
    {
        id: 18,
        brand: 'mercedes',
        brandName: 'Mercedes-Benz',
        model: 'SL Roadster',
        year: 2025,
        price: 135000,
        mileage: '900 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://pugachev.miami/wp-content/uploads/2024/08/mercedes-benz-sl-2024-miami-7-min.jpg',
        description: 'Legendary roadster with modern luxury and exhilarating performance.',
        features: ['AMG Line', 'Burmester Sound System', 'Convertible Roof', 'Sport Package']
    },

    // Audi Cars
    {
        id: 19,
        brand: 'audi',
        brandName: 'Audi',
        model: 'RS6 Avant',
        year: 2024,
        price: 65000,
        mileage: '27,500 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://media.ed.edmunds-media.com/audi/rs-6/2025/oem/2025_audi_rs-6_wagon_performance_fq_oem_1_1600.jpg',
        description: 'High-performance estate car with quattro all-wheel drive.',
        features: ['RS Package', 'Bang & Olufsen Sound', 'Audi Virtual Cockpit', 'Sport Suspension']
    },
    {
        id: 20,
        brand: 'audi',
        brandName: 'Audi',
        model: 'Q8',
        year: 2024,
        price: 85000,
        mileage: '14,000 km',
        fuel: 'Diesel',
        transmission: 'Automatic',
        image: 'https://automjete.doraepare.com/images/thumbs/0026143_Audi%20Q8%202024%20Front_3.jpeg',
        description: 'Luxury SUV coupe with distinctive design and advanced technology.',
        features: ['S Line Package', 'Matrix LED Headlights', 'Audi Pre Sense', 'Adaptive Air Suspension']
    },
    {
        id: 21,
        brand: 'audi',
        brandName: 'Audi',
        model: 'A4',
        year: 2023,
        price: 48000,
        mileage: '9,000 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://www.automotosvijet.com/images/stories/02021/956-2023-audi-a4-avant-unofficial-rendering.jpg',
        description: 'Premium compact sedan with quattro all-wheel drive technology.',
        features: ['S Line Styling', 'Audi Virtual Cockpit', 'MMI Navigation', 'Premium Package']
    },
    {
        id: 22,
        brand: 'audi',
        brandName: 'Audi',
        model: 'A6',
        year: 2023,
        price: 52000,
        mileage: '82,500 km',
        fuel: 'Diesel',
        transmission: 'Automatic',
        image: 'https://resource.digitaldealer.com.au/image/196221260366eb3f334aeb5825673000_900_600-c.jpg',
        description: 'Executive sedan with sophisticated technology and elegant design.',
        features: ['S Line Package', 'Audi Virtual Cockpit', 'MMI Navigation Plus', 'Comfort Package']
    },
    {
        id: 23,
        brand: 'audi',
        brandName: 'Audi',
        model: 'Q5',
        year: 2023,
        price: 55000,
        mileage: '16,000 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://cdn.yeecar.com.au/uploads/20230613/9161344400d082bb409ab0e0dbe8a8ab.jpg',
        description: 'Versatile SUV with quattro all-wheel drive and premium comfort.',
        features: ['S Line Styling', 'Audi Virtual Cockpit', 'MMI Navigation', 'Comfort Package']
    },
    {
        id: 24,
        brand: 'audi',
        brandName: 'Audi',
        model: 'TT RS',
        year: 2023,
        price: 82000,
        mileage: '3,500 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://www.topgear.com/sites/default/files/2023/09/DSC00216.jpg',
        description: 'High-performance sports car with iconic design and RS power.',
        features: ['RS Package', 'Bang & Olufsen Sound', 'Audi Virtual Cockpit', 'Sport Suspension']
    },
    {
        id: 25,
        brand: 'audi',
        brandName: 'Audi',
        model: 'e-tron GT',
        year: 2024,
        price: 95000,
        mileage: '2,800 km',
        fuel: 'Electric',
        transmission: 'Automatic',
        image: 'https://www.bpmcdn.com/f/files/shared/feeds/gps/2023/10/web1_231021-todaysdrive-2024audie-trongt_1.jpg',
        description: 'All-electric luxury sports car with stunning design and exceptional performance.',
        features: ['e-tron Package', 'Bang & Olufsen Sound', 'Audi Virtual Cockpit', 'Fast Charging']
    },
    {
        id: 26,
        brand: 'audi',
        brandName: 'Audi',
        model: 'RSQ8',
        year: 2024,
        price: 110000,
        mileage: '1,500 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://luxeautodrive.com.au/wp-content/uploads/2024/02/Audi-RSQ8-sydney-rental-14.webp',
        description: 'High-performance SUV with RS power and quattro all-wheel drive.',
        features: ['RS Package', 'Bang & Olufsen Sound', 'Audi Virtual Cockpit', 'Sport Suspension']
    },
    {
        id: 27,
        brand: 'audi',
        brandName: 'Audi',
        model: 'A8 L',
        year: 2024,
        price: 130000,
        mileage: '2,300 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://i.ytimg.com/vi/OlurWpgH8D4/maxresdefault.jpg',
        description: 'Flagship luxury sedan with unparalleled comfort and innovative technology.',
        features: ['Executive Package', 'Bang & Olufsen Sound', 'Audi Virtual Cockpit', 'Executive Lounge']
    },

    // Volkswagen Cars
    {
        id: 28,
        brand: 'volkswagen',
        brandName: 'Volkswagen',
        model: 'Touareg',
        year: 2023,
        price: 65000,
        mileage: '16,000 km',
        fuel: 'Diesel',
        transmission: 'Automatic',
        image: 'https://www.rai.sk/wp-content/uploads/2024/11/thumb_188_800_0_0_0_auto-9.webp',
        description: 'Premium SUV with sophisticated technology and exceptional comfort.',
        features: ['R-Line Package', 'Digital Cockpit', 'Travel Assist', 'Air Suspension']
    },
    {
        id: 29,
        brand: 'volkswagen',
        brandName: 'Volkswagen',
        model: 'Golf 8 GTI',
        year: 2023,
        price: 38000,
        mileage: '46,500 km',
        fuel: 'Petrol',
        transmission: 'Manual',
        image: 'https://media.citizen.co.za/wp-content/uploads/2023/08/VGTI1.jpg',
        description: 'Iconic hot hatch with legendary performance and driving dynamics.',
        features: ['Performance Package', 'DCC Adaptive Chassis', 'Discover Pro Navigation', 'GTI Interior']
    },
    {
        id: 30,
        brand: 'volkswagen',
        brandName: 'Volkswagen',
        model: 'Passat B8',
        year: 2023,
        price: 42000,
        mileage: '11,000 km',
        fuel: 'Diesel',
        transmission: 'Automatic',
        image: 'https://d4n0y8dshd77z.cloudfront.net/listings/56361492/lg/img-1701514590-4948534b10b6.jpg',
        description: 'Elegant sedan with advanced technology and exceptional efficiency.',
        features: ['R-Line Styling', 'Digital Cockpit', 'Travel Assist', 'Premium Sound System']
    },
    {
        id: 31,
        brand: 'volkswagen',
        brandName: 'Volkswagen',
        model: 'Tiguan',
        year: 2023,
        price: 45000,
        mileage: '14,500 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://alandaygroup.co.uk/client/4/6694/1.jpg',
        description: 'Versatile SUV with modern design and practical functionality.',
        features: ['R-Line Package', 'Digital Cockpit', 'Travel Assist', 'Comfort Package']
    },
    {
        id: 32,
        brand: 'volkswagen',
        brandName: 'Volkswagen',
        model: 'Arteon',
        year: 2023,
        price: 48000,
        mileage: '8,000 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://i.ytimg.com/vi/f_7B9cDcGy4/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDgnMSEol4rK6xsQ6VBaLPnljjGYg',
        description: 'Elegant fastback with sophisticated design and premium features.',
        features: ['R-Line Styling', 'Digital Cockpit', 'Travel Assist', 'Premium Sound System']
    },
    {
        id: 33,
        brand: 'volkswagen',
        brandName: 'Volkswagen',
        model: 'Golf 7R',
        year: 2019,
        price: 26000,
        mileage: '94,200 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://cdn.avo.africa/cdn-cgi/image/width=1400,height=933/https://image.blob.ix.co.za/Used/8091546/12/2019-Black-Volkswagen-Golf-R-20-TSI-R-DSG-228KW-8091546-12-1439x1080.jpg',
        description: 'Ultimate performance Golf with all-wheel drive and racing pedigree.',
        features: ['R Performance Package', '4MOTION AWD', 'DCC Adaptive Chassis', 'R Interior']
    },
    {
        id: 34,
        brand: 'volkswagen',
        brandName: 'Volkswagen',
        model: 'ID.4',
        year: 2024,
        price: 45000,
        mileage: '3,800 km',
        fuel: 'Electric',
        transmission: 'Automatic',
        image: 'https://di-uploads-pod44.dealerinspire.com/nyevolkswagen/uploads/2024/06/2024-VW-ID.4-Model-1.jpg',
        description: 'All-electric SUV with innovative design and sustainable mobility.',
        features: ['ID. Light', 'Digital Cockpit', 'Travel Assist', 'Fast Charging']
    },
    {
        id: 35,
        brand: 'volkswagen',
        brandName: 'Volkswagen',
        model: 'Polo GTI',
        year: 2024,
        price: 32000,
        mileage: '5,200 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://image.blob.ix.co.za/Used/8141618/1/2024-White-Volkswagen-Polo-Hatch-20-GTI-DSG-8141618-1-1440x1080.jpg',
        description: 'Compact hot hatch with GTI performance and dynamic handling.',
        features: ['GTI Package', 'DCC Adaptive Chassis', 'Discover Pro Navigation', 'GTI Interior']
    },
    {
        id: 36,
        brand: 'volkswagen',
        brandName: 'Volkswagen',
        model: 'T-Roc R',
        year: 2024,
        price: 48000,
        mileage: '2,100 km',
        fuel: 'Petrol',
        transmission: 'Automatic',
        image: 'https://carsguide-res.cloudinary.com/image/upload/f_auto,fl_lossy,q_auto,t_default/v1/editorial/story/hero_image/2023-Volkswagen-T-Roc-R-Grid-SUV-black-press-image-1001x565p-(1).jpg',
        description: 'High-performance compact SUV with R power and sporty design.',
        features: ['R Performance Package', '4MOTION AWD', 'DCC Adaptive Chassis', 'R Interior']
    }
];

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const carSlides = document.querySelectorAll('.car-slide');
const indicators = document.querySelectorAll('.indicator');
const inventoryGrid = document.getElementById('inventoryGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('carModal');
const modalBody = document.querySelector('.modal-body');
const closeModal = document.querySelector('.close');
const contactForm = document.getElementById('contactForm');

// Mobile Navigation
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Car Showcase Slider
let currentSlide = 0;
const totalSlides = carSlides.length;

function showSlide(index) {
    carSlides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    carSlides[index].classList.add('active');
    indicators[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

// Auto-advance slides every 4 seconds
setInterval(nextSlide, 4000);

// Manual slide control
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

// Smooth scrolling function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Render car inventory
function renderInventory(cars = carInventory) {
    inventoryGrid.innerHTML = '';
    
    cars.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <div class="car-image">
                <img src="${car.image}" alt="${car.brandName} ${car.model}">
                <div class="car-badge">${car.brandName}</div>
            </div>
            <div class="car-info">
                <div class="car-brand">${car.brandName}</div>
                <div class="car-model">${car.model}</div>
                <div class="car-specs">
                    <span>${car.year}</span>
                    <span>${car.mileage}</span>
                    <span>${car.fuel}</span>
                </div>
                <div class="car-price">€${car.price.toLocaleString()}</div>
                <div class="car-actions">
                    <button class="btn-details" onclick="showCarDetails(${car.id})">View Details</button>
                    <button class="btn-inquire" onclick="inquireAboutCar(${car.id})">Inquire</button>
                </div>
            </div>
        `;
        inventoryGrid.appendChild(carCard);
    });
}

// Filter cars by brand
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        let filteredCars;
        
        if (filter === 'all') {
            filteredCars = carInventory;
        } else {
            filteredCars = carInventory.filter(car => car.brand === filter);
        }
        
        renderInventory(filteredCars);
    });
});

// Show car details in modal
function showCarDetails(carId) {
    const car = carInventory.find(c => c.id === carId);
    if (!car) return;
    
    modalBody.innerHTML = `
        <div class="car-details">
            <div class="car-detail-image">
                <img src="${car.image}" alt="${car.brandName} ${car.model}">
            </div>
            <div class="car-detail-info">
                <h2>${car.brandName} ${car.model}</h2>
                <div class="car-detail-specs">
                    <div class="spec-item">
                        <strong>Year:</strong> ${car.year}
                    </div>
                    <div class="spec-item">
                        <strong>Price:</strong> €${car.price.toLocaleString()}
                    </div>
                    <div class="spec-item">
                        <strong>Mileage:</strong> ${car.mileage}
                    </div>
                    <div class="spec-item">
                        <strong>Fuel:</strong> ${car.fuel}
                    </div>
                    <div class="spec-item">
                        <strong>Transmission:</strong> ${car.transmission}
                    </div>
                </div>
                <div class="car-description">
                    <h3>Description</h3>
                    <p>${car.description}</p>
                </div>
                <div class="car-features">
                    <h3>Key Features</h3>
                    <ul>
                        ${car.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                <div class="car-actions-modal">
                    <button class="btn btn-primary" onclick="inquireAboutCar(${car.id})">Request Information</button>
                    <button class="btn btn-secondary" onclick="scheduleTestDrive(${car.id})">Schedule Test Drive</button>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Inquire about car
function inquireAboutCar(carId) {
    const car = carInventory.find(c => c.id === carId);
    if (!car) return;
    
    // Pre-fill the contact form with car information
    const interestSelect = document.getElementById('interest');
    interestSelect.value = car.brand;
    
    // Scroll to contact form
    scrollToSection('contact');
    
    // Show notification
    showNotification(`Thank you for your interest in the ${car.brandName} ${car.model}! Please fill out the form below and we'll get back to you soon.`);
}

// Schedule test drive
function scheduleTestDrive(carId) {
    const car = carInventory.find(c => c.id === carId);
    if (!car) return;
    
    showNotification(`Test drive request received for ${car.brandName} ${car.model}! Our team will contact you to schedule your appointment.`);
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Contact form handling
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const interest = formData.get('interest');
    const message = formData.get('message');
    
    // Simulate form submission
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.innerHTML = '<span class="loading"></span> Sending...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        showNotification(`Thank you, ${name}! Your message has been sent successfully. We'll get back to you within 24 hours.`);
        contactForm.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 2000);
});

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: auto;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// Brand card interactions
document.querySelectorAll('.brand-card').forEach(card => {
    card.addEventListener('click', () => {
        const brand = card.getAttribute('data-brand');
        // Filter to show only cars from this brand
        filterButtons.forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-filter="${brand}"]`).classList.add('active');
        
        const filteredCars = carInventory.filter(car => car.brand === brand);
        renderInventory(filteredCars);
        
        // Scroll to inventory section
        scrollToSection('inventory');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.brand-card, .service-card, .car-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    // Render initial inventory
    renderInventory();
    
    // Add some CSS for the modal car details
    const style = document.createElement('style');
    style.textContent = `
        .car-details {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
        }
        
        .car-detail-image img {
            width: 100%;
            height: 300px;
            object-fit: cover;
            border-radius: 10px;
        }
        
        .car-detail-specs {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            margin: 1rem 0;
        }
        
        .spec-item {
            padding: 0.5rem;
            background: #f8f9fa;
            border-radius: 5px;
        }
        
        .car-description,
        .car-features {
            margin: 1rem 0;
        }
        
        .car-features ul {
            list-style: none;
            padding: 0;
        }
        
        .car-features li {
            padding: 0.5rem 0;
            border-bottom: 1px solid #eee;
        }
        
        .car-features li:before {
            content: '✓';
            color: #27ae60;
            font-weight: bold;
            margin-right: 0.5rem;
        }
        
        .car-actions-modal {
            display: flex;
            gap: 1rem;
            margin-top: 2rem;
        }
        
        @media (max-width: 768px) {
            .car-details {
                grid-template-columns: 1fr;
            }
            
            .car-detail-specs {
                grid-template-columns: 1fr;
            }
            
            .car-actions-modal {
                flex-direction: column;
            }
        }
    `;
    document.head.appendChild(style);
});

// Add keyboard navigation for modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Add smooth reveal animation for sections
const revealSections = document.querySelectorAll('section');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.1 });

revealSections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    revealObserver.observe(section);
});

// Add revealed class styles
const revealStyle = document.createElement('style');
revealStyle.textContent = `
    section.revealed {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(revealStyle);
