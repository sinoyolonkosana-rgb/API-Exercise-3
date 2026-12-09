const API_URL = 'https://raw.githubusercontent.com/matthew-dean-brown/lifechoices_api/main/index.json';
// Fetch ONCE - this file has books + members + loans all together
async function buildArrays() {
try {
const response = await fetch(API_URL);
const data = await response.json();

const books = data.books;
const members = data.members;
const loans = data.loans;

// Treat 1 December 2026 as today's date
const today = new Date('2026-12-01');

// TODO: Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books
const titleAndGenre = [];
books.forEach((book) => {
titleAndGenre.push({ title: book.title, genre: book.genre });
});
console.log("1. Title and Genre:", titleAndGenre);

// TODO: Use map() to build an array of member full names
const memberNames = members.map((member) => `${member.firstName} ${member.lastName}`);
console.log("2. Member Full Names:", memberNames);

// TODO: Build an array of all the genres, with no duplicates
const allGenres = [...new Set(books.map((book) => book.genre))];
console.log("3. All Genres (no duplicates):", allGenres);

// TODO: Build an array of the books that are out of stock (available is 0)
const outOfStock = books.filter((book) => book.available === 0);
console.log("4. Out of Stock Books:", outOfStock);

// TODO: Build an array of overdue loans: not yet returned and due before today
const overdueLoans = loans.filter((loan) => {
return !loan.returned && new Date(loan.dueDate) < today;
});
console.log("5. Overdue Loans:", overdueLoans);

// TODO: Combine the members and loans to build an array of { name, totalLoans } objects
const memberLoanCounts = members.map((member) => {
const totalLoans = loans.filter((loan) => loan.memberId === member.id).length;
return {
name: `${member.firstName} ${member.lastName}`,
totalLoans: totalLoans
};
});
console.log("6. Members with Total Loans:", memberLoanCounts);

} catch (error) {
console.log("Error fetching or building arrays:", error);
}
}

buildArrays();
// BONUS TODO: Use template literals to display one of your arrays as an HTML list on a web page