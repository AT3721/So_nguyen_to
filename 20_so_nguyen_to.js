let numbers = parseInt(prompt("Nhập số lượng số nguyên tố cần in: "));
let count = 0;
let n = 2;

while (count < numbers) {
    let check = true;
    for (let i = 2; i <= n - 1; i++) {
        if (n % i === 0) {
            check = false;
            break;
        }
    }
    if (check) {
        document.write("Số thứ " + (count + 1) + ": " + n + "<br>");
        count++;
    }
    n++;
}
document.getElementById("count").innerHTML = numbers;