let playlist = ["Iris", "Losing My Religion", "Sultans of Swing", "Sweet Home Alabama", "Boy's Don't Cry", "Your love", "Can't stop", "Dream On"];

console.log(playlist.includes("Iris"));

console.log(playlist.indexOf("Losing My Religion"));

let selecao = playlist.slice(0, 3);
console.log(selecao);

playlist.splice(1, 1);
console.log(playlist);

playlist.sort();
console.log(playlist);

playlist.reverse();
console.log(playlist);

console.log(playlist.join(" - "));
