class WordCounter {
  text: string;

  constructor(text: string) {
    this.text = text;
  }

  getText(): string {
    return this.text;
  }

  counter (): Map<string, number> {
    let word = "";
    const map = new Map<string, number>();


    for (let i = 0; i < this.text.length; i++) {
      const char = this.text[i];
      
      if (char === " ") {
        if (map.has(word)) {
          const val = map.get(word);

          map.set(word, val!+1);
        } else {
          map.set(word, 1);
        }

        word = ""
      } else {
        word += char;  // word = word + char
      }
    }
   //Arreglo de bug 
      if (word !== "") {
        if (map.has(word)) { //preguntamos si esa palabra ya está en el mapa
          map.set(word, map.get(word)! + 1); //obtenemos el valor actual de word del mapa y le sumamos uno 
        } else {
            map.set(word, 1); //si no existe, se le asigna el valor de 1
      }
}

    return map;
  }
}


const text = "Una vida sin pan o una vida feliz";
const wordCounter = new WordCounter(text);
console.log(wordCounter.getText());

const result = wordCounter.counter();

result.forEach((k, v) => {
  console.log(k, "-", v);
})
/*
const text = "vive como si fueras a morir mañana, aprende como si fueras a vivir siempre";
const wordCounter = new WordCounter(text);
console.log(wordCounter.getText());

const result = wordCounter.counter();

result.forEach((k, v) => {
  console.log(k, "-", v);
})*/