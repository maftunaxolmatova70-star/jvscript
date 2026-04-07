// 1-topshiriq. Tezlikni topish
let s = 100,
  t = 2;
console.log("Tezlik:", s / t);

// 2-topshiriq. Masofani topish
let v = 60,
  t2 = 3;
console.log("Masofa:", v * t2);

// 3-topshiriq. Doira uzunligi va yuzasi (R berilgan)
let R = 5;
console.log("Uzunligi:", 2 * 3.14 * R);
console.log("Yuzasi:", 3.14 * R * R);

// 4-topshiriq. A va B sonlarining qiymatini almashtirish
let A = 10,
  B = 20;
[A, B] = [B, A];
console.log("A:", A, "B:", B);

// 5-topshiriq. Ikki xonali sonni bo'laklash (masalan: 45)
let son2 = 45;
let onlar = Math.floor(son2 / 10);
let birlar = son2 % 10;
console.log("O'nlik:", onlar, "Birlik:", birlar, "Yig'indisi:", onlar + birlar);

// 6-topshiriq. Uch xonali sonning yuzlar xonasi (masalan: 732)
let son3 = 732;
console.log("Yuzlar xonasi:", Math.floor(son3 / 100));

// 7-topshiriq. To'g'ri to'rtburchak yuzasi va perimetri
let a = 10,
  b = 5;
console.log("Yuzasi:", a * b);
console.log("Perimetri:", 2 * (a + b));

// 8-topshiriq. Ikkita sonning o'rta arifmetigi
let n1 = 10,
  n2 = 20;
console.log("O'rta arifmetik:", (n1 + n2) / 2);

// 9-topshiriq. Abdulazizning jami xaridi
let x_kg = 2,
  a_narx = 15000;
let y_kg = 3,
  b_narx = 12000;
console.log("Jami savdo:", x_kg * a_narx + y_kg * b_narx);

// 10-topshiriq. N sekundda necha to'la minut bor
let N = 350;
console.log("To'la o'tgan minutlar:", Math.floor(N / 60));
