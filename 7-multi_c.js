const args = process.argv.slice(2);
const count = parseInt(args[0]);

if (isNaN(count)) {
    console.log("Missing number of occurrences");
} else {
    let output = "";
    let times = count > 0 ? count : -count;  // handle negative numbers
    for (let i = 0; i < times; i++) {
        output += "C is fun\n";
    }
    console.log(output.trim());
}


