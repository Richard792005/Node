// make question rl 

const fs = require('fs')
const chalk = require('chalk')
const validator = require('validator')
// const readline = require('readline')
// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// })
const dataPath = './data'
const contactPath = './data/contact.json'
if (!fs.existsSync(dataPath)) {
    fs.mkdirSync(dataPath)
}

if (!fs.existsSync(contactPath)) {
    fs.writeFileSync(contactPath, '[]', 'utf8')
}

// make readline

// rl.question('Silahkan masukan nama :', (name) => {
//     rl.question('Silahkan masukan nomor Telepon :', (telp) => {
//         rl.question('Silahkan masukan Email :', (email) => {

//             const contacts = {
//                 nama : name,
//                 telp : telp,
//                 email : email
//             }

//             // check and get data from contact.json
//             const contactBuffer = fs.readFileSync('./data/contact.json', 'utf8')
//             // convert to json
//             const contact = JSON.parse(contactBuffer)

//             contact.push(contacts)

//             // use fs write to input 
//             fs.writeFileSync('./data/contact.json', JSON.stringify(contact, null, 2), 'utf8')

//             rl.close()
//         })
//     })
// })

// convert to promise async await

// const pertanyaan = (pertanyaan) => {
//     return new Promise(function (resolve, reject) {
//         rl.question(pertanyaan, (name) => {
//             resolve(name)
//         })
//     })
// }


// const pertanyaan2 = () => {
//     return new Promise(function (resolve, reject) {
//         rl.question('Silahkan Masukan Nama : ', (telp) => {
//             resolve(telp)
//         })
//     })
// }
// const pertanyaan3 = () => {
//     return new Promise(function (resolve, reject) {
//         rl.question('Silahkan Masukan Nama : ', (email) => {
//             resolve(email)
//         })
//     })
// }

const simpanContact = (name, telp, email) => {
    const contact = {
        name: name,
        telp: telp,
        email: email
    }
    const contactBuffer = fs.readFileSync(contactPath, 'utf8')


    // convert to JSON
    const contacts = JSON.parse(contactBuffer)
    // Baru 

        // check duplikat 

        const duplikat = contacts.find(function (contact, i) {
            return (
                contact.email.toLowerCase() === email.toLowerCase() ||
                contact.name.toLowerCase() === name.toLowerCase()
            )
        })
        if (duplikat) {
            console.log(chalk.black.bold.bgRedBright(`Maaf kamu ${name}, ❌ sudah terinput di System, Gunakan Email lain !`))
            return false
            // console.log(duplikat)
        }
        // selesai

        // cek validasi nomor 
        if (telp) {
            if (!validator.isMobilePhone(telp, 'id-ID')) {
                console.log(chalk.black.bold.bgRedBright(`Maaf ${name} ❌ Nomor tidak valid!`))
                return false
            }
        }
        // selesai

        // cek validasi email 
        if (!validator.isEmail(email)) {
            console.log(chalk.black.bold.bgRedBright(`Maaf ${name} ❌ Email tidak valid!`))
            return false
        }
        // selesai

    // selesai

    

    contacts.push(contact)

    // input to contact.json with JSON Stringify and fs.writeFileSync
    fs.writeFileSync(contactPath, JSON.stringify(contacts, null, 2), 'utf8')

    // console.log thanks
    console.log(chalk.blackBright.bold.bgGreenBright(`✅ Terimakasih ${name} sudah memasukan data !`))

    // rl.close()
}

module.exports = {
    // pertanyaan,
    simpanContact
}