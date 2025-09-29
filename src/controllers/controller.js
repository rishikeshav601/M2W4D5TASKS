let profile = [];
let books = [{ id: '1', title: 'Node.js Basics' }];

//task1
const getWelcome = (req, res) => {
    res.json({ "message": "Welcome to Express Backend!" });
};

//task2
const postProfile = (req, res) => {
    const { name, age } = req.body;
    profile[name] = { name, age }
    res.status(201).json({ ...profile[name], status: "profile created" });
};

//task3
const getProfile = (req, res) => {
    const { profilename } = req.body;
    if (profile[profilename]) {
        res.json(profile[profilename]);
    } else {
        res.status(404).json({ message: "profile nort found" });
    }
};

//task4
const getAllProfiles = (req, res) => {
    res.json(Object.values(profile));
}

//task5
const putProfile = (req, res) => {
    const { profilename } = req.params;
    const { age } = req.body;
    if (profile[profilename]) {
        profile[profilename].age = age;
        res.json(profile[profilename]);
    } else {
        res.status(404).json({ message: "Profile not found." });
    }
};

//task6
const deleteProfile = (req, res) => {
    const { profilename } = req.params;
    if (profile[profilename]) {
        delete profile[profilename];
        res.json({ message: "Profile deleted." });
    } else {
        res.status(404).json({ message: "Profile not found." });
    }
};

//task7
const getBooks = (req, res) => {
    res.json(books);
}

//task8
const postBook = (req, res) => {
    const { title } = req.body;
    const newBook = { id: String(books.length + 1), title };
    books.push(newBook);
    res.status(201).json(newBook);
}

//task9
const putBook = (req, res) => {
    const { id } = req.params;
    const { title } = req.body;
    const book = books.find(b => b.id === id);
    if (book) {
        book.title = title;
        res.json(book);
    } else {
        res.status(404).json({ message: "Book not found." });
    }
}

//task10
const deleteBook = (req, res) => {
    const { id } = req.params;
    const index = books.findIndex(b => b.id === id);
    if (index !== -1) {
        books.splice(index, 1);
        res.json({ message: "Book deleted." });
    } else {
        res.status(404).json({ message: "Book not found." });
    }
}

module.exports = { getWelcome, postProfile, getProfile, getAllProfiles, putProfile, deleteProfile, getBooks, postBook, putBook, deleteBook };