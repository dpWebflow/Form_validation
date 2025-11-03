let inputs = document.querySelectorAll('input');

let errors = {
    "ime_prezime": [],
    "korisnicko_ime": [],
    "email": [],
    "lozinka": [],
    "ponovi_lozinku": []
};

inputs.forEach(element => {
    element.addEventListener('change', e => {
        let currentInput = e.target;
        let inputValue = currentInput.value;
        let inputName = currentInput.getAttribute('name');

        // Resetovanje grešaka za trenutni unos
        errors[inputName] = [];

        if (inputValue.length > 4) {
            errors[inputName] = [];
            
            switch(inputName) {
                case 'ime_prezime':
                    let validation = inputValue.trim();
                    validation = validation.split(" ");
                    if(validation.length < 2) {
                        errors[inputName].push('moras napisati i ime i prezime');
                    }
                break;

                case 'email':
                    if(!validatedEmail(inputValue)) {
                        errors[inputName].push('Neispravna email adresa');
                    }
                break;

                case 'ponovi_lozinku':
                    let lozinka = document.querySelector('input[name="lozinka"]').value;
                    if(inputValue !== lozinka) {
                        errors[inputName].push('lozinke se ne poklapaju');
                    }
                break;



            }



        } else {
            errors[inputName].push('Polje ne moze imati manje od 5 karaktera');
        }

        populateErros(); // Poziva se globalna funkcija
    });
});

const populateErros = () => {

    for(let elem of document.querySelectorAll('ul')) {
        elem.remove();
    }
    // Prvo uklonimo sve postojeće greške
    document.querySelectorAll('ul').forEach(ul => ul.remove());

    for (let key of Object.keys(errors)) {
        let input = document.querySelector(`input[name="${key}"]`);
        let parentElement = input.parentElement;

        // Ako ima grešaka za ovo polje, dodaj ih
        if (errors[key].length > 0) {
            let errorsElement = document.createElement('ul');

            errors[key].forEach(error => {
                let li = document.createElement('li');
                li.innerText = error;
                errorsElement.appendChild(li);
            });

            parentElement.appendChild(errorsElement);
        }
    }
};

const validatedEmail = email => {
    if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
    // Logika ako je email validan
        return true;
    }

    return false;
}

