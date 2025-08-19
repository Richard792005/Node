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
            console.log(chalk.red.bold.inverse(`Maaf ${name} ❌ Nomor tidak valid!`))
            return false
        }
    }
    // selesai

    // cek validasi email 
    if (!validator.isEmail(email)) {
        console.log(chalk.red.inverse.bold(`Maaf ${name} ❌ Email tidak valid!`))
        return false
    }
    // selesai

    // selesai



    contacts.push(contact)

    // input to contact.json with JSON Stringify and fs.writeFileSync
    fs.writeFileSync(contactPath, JSON.stringify(contacts, null, 2), 'utf8')

    // console.log thanks
    console.log(chalk.green.inverse.bold(`✅ Terimakasih ${name} sudah memasukan data !`))

    // rl.close()
}

const loadContact = () => {
    const contactBuffer = fs.readFileSync(contactPath, 'utf8')
    const contacts = JSON.parse(contactBuffer)

    return (
        contacts
    )

}

const listContact = () => {
    // showing list of contact
    console.log(chalk.cyan.inverse.bold(`Daftar Kontak :`))
    const contacts = loadContact().forEach(function (contact, i) {
        console.log(
            `${String(i + 1)}. | ` +
            `Name : ${contact.name.padEnd(10)} |    ` +
            `Telp : ${contact.telp.padEnd(20)}`
        )
    })

    return contacts

}

// add detail contact

const detailContact = (name) => {
    const contacts = loadContact()
    const contact = contacts.find((contact) => {
        return contact.name.toLowerCase() === name.toLowerCase()
    })
    if (!contact) {
        console.log(chalk.black.bold.bgRedBright(`Maaf ${name} ❌ Nama tidak ditemukan!`))
        return false
    }

    const cc = contacts.forEach((contact, i) => {
        console.log(
            `${String(i + 1)}.   |` +
            `Name :${contact.name.padEnd(20)}  |` +
            `Email :${contact.email.padEnd(30)}|` +
            `Contact :${contact.telp}`
        )
    })

    return cc

}


const removeContact = (name) => {
    let names = []
    // check jika--nama="" adalah array maka gunakan
    // pasti kalau input nya --nama="Sandika" --nama="Yaldriyan" maka yargs akan ubah ke array jadi nama = [Sandika, Yaldriyan]
    
    if (Array.isArray(name) === true) {
        names = name
        // sekarang names = []
    }
    // kalau bukan array maka harus diubah ke array
        // misal inputnya  --nama="Sandika, Yaldriyan" itu yargs otomatis jadi string digabung, makanya harus dipisah
        //  >>>> --nama= ["Sandika" , "Yaldriyan"]
    else {
        names = name.split(',').map(function (n) {
            return n.trim()
        })
    }
    //sudah dapat names yang beirisi pasti array

    const contacts = loadContact()
    // output : [{nama : , telp :, email :,}]

    // looping names array agar setiap isinya itu di cek apakah setiap nama sama dengan nama di dalam contacts
    names.forEach(function (n, i) {
        const contact = contacts.find((c) => {
            return c.name.toLowerCase() === n.toLowerCase()
        })
        if (!contact) {
            console.log(chalk.red.inverse.bold(`${name} tidak ditemukan oleh sistem !`))
        }
    })

    // gunakan filter untuk menghapus contact yang ada di names array
    // sekarang pakai .some pada names array agar setiap isinya di cek ada yang sama dengan contacts atau tidak
    const newContacts2 = contacts.filter(function (contact, i) {
        const cek = names.some(function(n) {
            return n.toLowerCase() === contact.name.toLowerCase() //kalau ada yang sama maka cek akan true
        })
        // karena some menghasilkan nilai true or false
        // kita filter hanya mengembalikan item yang !some atau bukan true 
        // jadi false maka akan di hapus
        return cek === false
    })

    // some dijalankan untuk tiap contact
    // Untuk contact.name = "Yaldriyan" → names.some(...) mengecek 'yaldriyan' === 'yaldriyan' → true
    // Untuk contact.name = "Sandika" → names.some(...) mengecek 'sandika' === 'sandika' → true
    // Untuk contact.name = "Budi" → names.some(...) mengecek 'budi' === 'yaldriyan' dan 'budi' === 'sandika' → false
    // !some membalik hasil
    // Yaldriyan → !true → false → filter menghapus contact ini
    // Sandika → !true → false → filter menghapus contact ini
    // Budi → !false → true → filter mempertahankan contact ini
    // filter mengembalikan array baru
    // Hanya yang true setelah !some dimasukkan → [ { name: 'Budi', telp: '789' } ]
    // Jadi intinya: filter memilih item yang !some = true` → yang tidak ada di daftar nama yang mau dihapus.
    // akan mengembalikan array baru nama di contact yang tidak sama dengan input nama 
    // misal kita msukan nama yaldriyan , maka yaldriyan tidak akan di tampilkan 
    // [
    //     { name: 'Sandika', telp: 'bla bla bla', email: 'Sandika@gmail.com'}
    // ]

    // console.log(newContacts)

    console.log(chalk.green.inverse.bold(`✅ ${name} sudah berhasil di hapus !`))
    fs.writeFileSync(contactPath, JSON.stringify(newContacts2, null, 2))

    // const check =(contacts.length)
    // const check2 =(newContacts.length)
    // console.log( `length 1 : ${check} length 2 : ${check2}`)
    // console.log(newContacts)

}

module.exports = {
    // pertanyaan,
    simpanContact,
    listContact,
    detailContact,
    removeContact
}