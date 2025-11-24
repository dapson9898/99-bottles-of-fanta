let less;
for (i = 99; i > 0; i--) {
    i - 1 == 0 ? (less = "no") : (less = i - 1);
    lyrics.innerHTML += `<p>${i}   bottles of fanta on the wall,  ${i}  bottles of fanta. </p>`;
    lyrics.innerHTML += `<p>Take one down and pass it around, ${less} bottles of fanta on the wall.</p>`;
}
lyrics.innerHTML += `<p>No more bottles of fanta on the wall, no more bottles of fanta.</p>`;
lyrics.innerHTML += `<p>Go to the store and buy some more, 99 bottles of fanta on the wall.</p>`;
