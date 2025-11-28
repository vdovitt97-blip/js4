let car = {
    manufacturer: "Toyota",
    model: "Camry",
    year: 2020,
    speed: 90
};

function showCarInfo(car) {
    console.log("Виробник: " + car.manufacturer);
    console.log("Модель: " + car.model);
    console.log("Рік випуску: " + car.year);
    console.log("Середня швидкість: " + car.speed);
}

function calculateTime(distance, car) {
    let time = distance / car.speed;
    let breaks = Math.floor(time / 4);
    return time + breaks;
}



function addFractions(a, b) {
    return {
        numerator: a.numerator * b.denominator + b.numerator * a.denominator,
        denominator: a.denominator * b.denominator
    };
}

function subtractFractions(a, b) {
    return {
        numerator: a.numerator * b.denominator - b.numerator * a.denominator,
        denominator: a.denominator * b.denominator
    };
}

function multiplyFractions(a, b) {
    return {
        numerator: a.numerator * b.numerator,
        denominator: a.denominator * b.denominator
    };
}

function divideFractions(a, b) {
    return {
        numerator: a.numerator * b.denominator,
        denominator: a.denominator * b.numerator
    };
}

function reduceFraction(f) {
    let gcd = function(a, b) {
        while (b !== 0) {
            let temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    };
    let g = gcd(f.numerator, f.denominator);
    return {
        numerator: f.numerator / g,
        denominator: f.denominator / g
    };
}

let time = {
    hours: 20,
    minutes: 30,
    seconds: 45
};

function showTime(t) {
    console.log(
        (t.hours < 10 ? "0" : "") + t.hours + ":" +
        (t.minutes < 10 ? "0" : "") + t.minutes + ":" +
        (t.seconds < 10 ? "0" : "") + t.seconds
    );
}

function addSeconds(t, sec) {
    t.seconds = t.seconds + sec;
    if (t.seconds >= 60) {
        t.minutes = t.minutes + Math.floor(t.seconds / 60);
        t.seconds = t.seconds % 60;
    }
    if (t.minutes >= 60) {
        t.hours = t.hours + Math.floor(t.minutes / 60);
        t.minutes = t.minutes % 60;
    }
    t.hours = t.hours % 24;
}

function addMinutes(t, min) {
    t.minutes = t.minutes + min;
    if (t.minutes >= 60) {
        t.hours = t.hours + Math.floor(t.minutes / 60);
        t.minutes = t.minutes % 60;
    }
    t.hours = t.hours % 24;
}

function addHours(t, h) {
    t.hours = (t.hours + h) % 24;
}
