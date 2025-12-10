interface PrizeLogger {
  (msg: string): void;
}

interface Employee {
id: number;
name: string;
surname: string;
available: boolean;
salary: number;
}

interface Employee {
markPrize?: PrizeLogger;
}

function getAllWorkers(): Employee[] {
  return [
    { id: 1, name: 'Ігор', surname: 'Бойченко', available: false, salary: 1000 },
    { id: 2, name: 'Олексій', surname: 'Горбатюк', available: true, salary: 1500 },
    { id: 3, name: 'Тарас', surname: 'Литвин', available: true, salary: 1600 },
    { id: 4, name: 'Роман', surname: 'Шипоша', available: true, salary: 1300 }
  ];
}

function getWorkerByID(id: number): Employee | undefined {
  return getAllWorkers().find((w) => w.id === id);
}

function PrintWorker(worker: Employee): void {
  console.log(`${worker.name} ${worker.surname} got salary ${worker.salary}`);
}

const logPrize: PrizeLogger = (msg: string): void => {
  console.log(msg);
};

logPrize('Перший виклик PrizeLogger');

function markPrize(msg: string): void {
  logPrize(`Приз: ${msg}`);
}

markPrize('Кращий працівник місяця');

const workers = getAllWorkers();
const worker2 = getWorkerByID(2);
if (worker2) {
  worker2.markPrize = logPrize;
  PrintWorker(worker2);
  worker2.markPrize?.('Премія за сумлінну працю');
}

interface Person {
  name: string;
  email: string;
}

interface Author extends Person {
  numBooksPublished: number;
}

interface Librarian extends Person {
  department: string;
  assistCustomer(custName: string): void;
}

const favoriteAuthor: Author = {
  name: 'Стівен Кінг',
  email: 'stephen.king@example.com',
  numBooksPublished: 63,
};

class UniversityLibrarian implements Librarian {
  name!: string;
  email!: string;
  department!: string;

  assistCustomer(custName: string): void {
    console.log(`${this.name} is assisting ${custName}`);
  }
}

let favoriteLibrarian: Librarian = new UniversityLibrarian();
favoriteLibrarian.name = 'Ірина';
favoriteLibrarian.email = 'iryna.lib@example.com';
favoriteLibrarian.department = 'Науковий відділ';
favoriteLibrarian.assistCustomer('Олег');

abstract class ReferenceItem {

  private _publisher!: string;

  static department: string = 'Бібліотечний відділ';

  constructor(public title: string, protected year: number) {
    console.log('Creating a new ReferenceItem ...');
  }

  // 2.5.4.a – геттер publisher
  get publisher(): string {
    return this._publisher.toUpperCase();
  }

  set publisher(newPublisher: string) {
    this._publisher = newPublisher;
  }

  abstract printCitation(): void;

  printItem(): void {
  console.log(`${this.title} was published in ${this.year}`);
  console.log(`Department: ${ReferenceItem.department}`);
  }
}

class Encyclopedia extends ReferenceItem {
  constructor(title: string, year: number, public edition: number) {
    super(title, year);
  }

  printItem(): void {
    
    super.printItem();
 
    console.log(`Edition: ${this.edition} (${this.year})`);
  }

  
  printCitation(): void {
    console.log(`${this.title} - ${this.year}`);
  }
}

const refBook: ReferenceItem = new Encyclopedia('Світова енциклопедія', 2023, 3);
refBook.publisher = 'Видавництво "Світ Знань"';
console.log(refBook.publisher); 
refBook.printItem();
refBook.printCitation();
let catalogLocation: [number, string];
catalogLocation = [42, 'Бібліотека на третьому поверсі'];

console.log(
  `Каталог #${catalogLocation[0]} знаходиться у: ${catalogLocation[1]}`
);
