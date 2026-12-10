function outerFunction() {
    let c = 0;
    function innerFunction() {
        c++;
        console.log("This is inner function!", c);
    }
    return innerFunction;
}

const inner = outerFunction();

inner();
inner();
inner();
inner();

// counter

const counterFun = () => {
    let count = 0;
    const increment = () => {
        count++;
        console.log(count);
    }
    return increment;
}

const inc = counterFun();

inc();
inc();
inc();
inc();
inc();
inc();
inc();
inc();
inc();
inc();