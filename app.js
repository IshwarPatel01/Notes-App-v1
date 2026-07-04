// // State
// // Storage
// // Actions
// // Render
// // Startup



// // State

// // notes = [
// //  {
// //    id,
// //    title,
// //    content
// //  }
// // ]

// // Storage

// // saveNotes()
// // loadNotes()

// // Actions

// // addNote()
// // deleteNote()
// // editNote()

// // Render

// // renderNotes()

// // Startup

// // loadNotes()
// // renderNotes()


// const notesTitleInput = document.querySelector(".notes__title-input")
// const notesContentInput = document.querySelector(".notes__content-input")
// const notesAddBtn = document.querySelector(".notes__add-btn")
// const notesSearchInput = document.querySelector(".notes__search-input")
// const notesListDiv = document.querySelector(".notes__list")


// let notesList = []
// let count = 0 
// let editingNoteId = null

// function saveNotes() {
//     localStorage.setItem("notes", JSON.stringify(notesList))
// }

// function loadNotes() {
//     const saveNotes =  localStorage.getItem("notes")
    
//     let noteListsArr = JSON.parse(saveNotes)

//     notesList = noteListsArr || []

//     let lastNotes = notesList[notesList.length - 1]

//     if(lastNotes){
//         count = lastNotes.id
//     }else{
//         count = 0
//     }


    
// }


// function addNotes(){
//     let cleanTitle = notesTitleInput.value.trim()
//     let cleanContent = notesContentInput.value.trim()
    
//     if(cleanTitle === "" || cleanContent === "") return
    
//     if(editingNoteId === null){
        
        
//         count++

//          let notesObj = {
//             id : count,
//             title : cleanTitle,
//             content : cleanContent
//             }

//             notesList.push(notesObj)

//     }else{

//         let foundNote = notesList.find(note => note.id === editingNoteId)

//         foundNote.title = cleanTitle
//         foundNote.content = cleanContent

//     }

//     saveNotes()

//     renderNotesList(notesList)

//     notesTitleInput.value = ""
//     notesContentInput.value = ""

//     editingNoteId = null
//     // console.log(notesList);

// }
// // console.log(notesList,count)

// notesAddBtn.addEventListener("click", addNotes)

// function renderNotesList(list) {

//     notesListDiv.textContent = ""

//     list.forEach((note) => {
//         const newArticle = document.createElement("article")
//         newArticle.id = note.id
//         newArticle.classList.add("note")

//         newArticle.innerHTML = `
        
//                     <h2 class="note__title">
//                         ${note.title}
//                     </h2>

//                     <p class="note__content">
//                         ${note.content}
//                     </p>

//                     <div class="note__actions">

//                         <button class="note__edit-btn">
//                             Edit
//                         </button>

//                         <button class="note__delete-btn">
//                             Delete
//                         </button>

//                     </div>
//         `
//         notesListDiv.appendChild(newArticle)

//     })

// }

        



    



// notesListDiv.addEventListener("click", deletenotes)
// notesListDiv.addEventListener("click", editNotes)

// function deletenotes(e){
    
//     if(e.target.className === "note__delete-btn"){
//         let clickId = Number(e.target.parentElement.parentElement.id)
//         // console.log(typeof clickId);
        
        
//         notesList = notesList.filter((note) => note.id !== clickId)

        
//         saveNotes()
        
//         renderNotesList(notesList)
//     }
//     // console.log(notesList);
// }



// loadNotes()
// renderNotesList(notesList)


// function editNotes(e) {

//     if(e.target.className === "note__edit-btn"){
//         let clickId = Number(e.target.parentElement.parentElement.id)
//         console.log(clickId);   

//         let foundNote = notesList.find(note => note.id === clickId) 
//         // console.log(foundNote);
        
//         notesTitleInput.value = foundNote.title
//         notesContentInput.value = foundNote.content

//         editingNoteId = foundNote.id
//         // console.log( editingNoteId);
//     }
// }
        
        
        
//     notesSearchInput.addEventListener("input", searchNote)

//     function searchNote(e) {
//         // console.log(e.target.value);

//         // if()
//         let searchText = (e.target.value.toLowerCase())

//         let foundNote = notesList.filter(note => note.title.toLowerCase().includes(searchText))
//         console.log(foundNote)


//         renderNotesList(foundNote)
//     }
        
        
//         // searchNote()
        

    





// // functions
// // savenotes()
// // loadnotes()
// // addnotes()
// // editnotes
// // 
// // rendernotes()





const notesTitleInput = document.querySelector(".notes__title-input");
const notesContentInput = document.querySelector(".notes__content-input");
const notesAddBtn = document.querySelector(".notes__add-btn");
const notesSearchInput = document.querySelector(".notes__search-input");
const notesListDiv = document.querySelector(".notes__list");

let notesList = [];
let count = 0;
let editingNoteId = null;

// ====================
// Storage
// ====================

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notesList));
}

function loadNotes() {
    const savedNotes = localStorage.getItem("notes");

    const notesArray = JSON.parse(savedNotes);

    notesList = notesArray || [];

    const lastNote = notesList[notesList.length - 1];

    if (lastNote) {
        count = lastNote.id;
    } else {
        count = 0;
    }
}

// ====================
// Actions
// ====================

function addNotes() {
    const cleanTitle = notesTitleInput.value.trim();
    const cleanContent = notesContentInput.value.trim();

    if (cleanTitle === "" || cleanContent === "") return;

    if (editingNoteId === null) {

        count++;

        const notesObj = {
            id: count,
            title: cleanTitle,
            content: cleanContent
        };

        notesList.push(notesObj);

    } else {

        const foundNote = notesList.find(
            note => note.id === editingNoteId
        );

        foundNote.title = cleanTitle;
        foundNote.content = cleanContent;
    }

    saveNotes();
    renderNotesList(notesList);

    notesTitleInput.value = "";
    notesContentInput.value = "";

    editingNoteId = null;
}

notesAddBtn.addEventListener("click", addNotes);

// ====================
// Render
// ====================

function renderNotesList(list) {

    notesListDiv.textContent = "";

    if (list.length === 0) {
        notesListDiv.innerHTML = `
            <p class="no-notes">
                No notes found.
            </p>
        `;
        return;
    }

    list.forEach((note) => {

        const newArticle = document.createElement("article");

        newArticle.id = note.id;
        newArticle.classList.add("note");

        newArticle.innerHTML = `
            <h2 class="note__title">
                ${note.title}
            </h2>

            <p class="note__content">
                ${note.content}
            </p>

            <div class="note__actions">

                <button class="note__edit-btn">
                    Edit
                </button>

                <button class="note__delete-btn">
                    Delete
                </button>

            </div>
        `;

        notesListDiv.appendChild(newArticle);
    });
}

// ====================
// Delete
// ====================

notesListDiv.addEventListener("click", deleteNotes);

function deleteNotes(e) {

    if (e.target.className !== "note__delete-btn") return;

    const clickedId = Number(
        e.target.parentElement.parentElement.id
    );

    notesList = notesList.filter(
        note => note.id !== clickedId
    );

    if (editingNoteId === clickedId) {
        editingNoteId = null;
        notesTitleInput.value = "";
        notesContentInput.value = "";
    }

    saveNotes();
    renderNotesList(notesList);
}

// ====================
// Edit
// ====================

notesListDiv.addEventListener("click", editNotes);

function editNotes(e) {

    if (e.target.className !== "note__edit-btn") return;

    const clickedId = Number(
        e.target.parentElement.parentElement.id
    );

    const foundNote = notesList.find(
        note => note.id === clickedId
    );

    notesTitleInput.value = foundNote.title;
    notesContentInput.value = foundNote.content;

    editingNoteId = foundNote.id;
}

// ====================
// Search
// ====================

notesSearchInput.addEventListener("input", searchNote);

function searchNote(e) {

    const searchText = e.target.value.toLowerCase().trim();

    if (searchText === "") {
        renderNotesList(notesList);
        return;
    }

    const foundNotes = notesList.filter(note =>
        note.title.toLowerCase().includes(searchText) ||
        note.content.toLowerCase().includes(searchText)
    );

    renderNotesList(foundNotes);
}

// ====================
// Startup
// ====================

loadNotes();
renderNotesList(notesList);