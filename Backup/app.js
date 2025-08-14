const contacts = require('./contacts.js')

const main = async () => {
    const name = await contacts.Writequestion('Masukan Nama Anda :')
    const telp = await contacts.Writequestion('Masukan Nomor Telepon Anda :')
    const email = await contacts.Writequestion('Masukan Nomor Email Anda:')
    // const name = await question1()
    // const telp = await question2()
    // const email = await question3()

    contacts.saveContact(name, telp, email)
}

main()

// i hide all complex part and separated it into new file which is contacts.js