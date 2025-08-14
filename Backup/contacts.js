// Making contact app with core and npm module

// create fs and readline
const fs = require('fs')
const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// create datapath if there's no path
const dirPath = './data/'
if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath)
}
// create datapath if there's no path
const datapath = './data/contact.json'
if (!fs.existsSync(datapath)) {
    fs.writeFileSync(datapath, '[]', 'utf8')
}


// calling readline to make question n answer
// rl.question('Masukan Nama Anda :', (name) => {
//     rl.question('Masukan Nomor telepon Anda :', (telp) => {
//         rl.question('Masukan Email Anda :', (email) => {
//             // make object to 
//             const contact = {
//                 name : name,
//                 telp : telp,
//                 email : email
//             }
//             // get the data from data path
//             const contactBuffer = fs.readFileSync('./data/contact.json', 'utf8')
//             // make contact to be data
//             const contacts = JSON.parse(contactBuffer)

//             // push object contact to contacs which has been parsed
//             contacts.push(contact)            
//             //write to datapath
//             fs.writeFileSync('./data/contact.json', JSON.stringify(contacts, null, 2), 'utf8')

//             rl.close()
//         })
//     })
// })



// to prevent our code touch callback hell
// use async await => promise

const Writequestion = (question) => {
    return new Promise(function (resolve, reject) {
        rl.question(question, (name) => {
            resolve(name)
        })
    })
}
// const question2 = () => {
//     return new Promise(function (resolve, reject) {
//         rl.question('Masukan telp Anda :', (telp) => {
//             resolve(telp)
//         })
//     })
// }
// const question3 = () => {
//     return new Promise(function (resolve, reject) {
//         rl.question('Masukan Email Anda :', (email) => {
//             resolve(email)
//         })
//     })
// }

// Make function to run process of creating contacts


const saveContact = (name, telp, email) => {
     // make object to 
     const contact = {
        name: name,
        telp: telp,
        email: email
    }
    // get the data from data path
    const contactBuffer = fs.readFileSync('./data/contact.json', 'utf8')
    // make contact to be data
    const contacts = JSON.parse(contactBuffer)

    // push object contact to contacs which has been parsed
    contacts.push(contact)
    //write to datapath
    fs.writeFileSync('./data/contact.json', JSON.stringify(contacts, null, 2), 'utf8')

    rl.close()
}

// exports all function we need to use on another file 

module.exports = {
    Writequestion : Writequestion,
    saveContact : saveContact
}