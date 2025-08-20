
// Criando a classe Animal que contém um método chamado speak;
class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    speak() {
        return(`name: ${this.name} and age: ${this.age}`);
    }
}

// Está estendendo a classe Animal(está herdando a classe) para utilizar o constructor 
class herdeiroDeClasse extends Animal {
    constructor(name, age) {
        super(name, age)
    }

    animal() {
        return(`animal: ${this.animal}, ${this.age}`)
    }
}

const newAnimal = new herdeiroDeClasse("garoto", 20)
const classAnimal = new Animal("Bob", 10)

const documento = document.querySelector("#titulo");
documento.textContent = `Classe nova: ${newAnimal.name}, ${newAnimal.age} <br> Classe antiga: ${classAnimal.name}, ${classAnimal.age}`;