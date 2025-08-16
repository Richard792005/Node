// const string = 'yaldriyan sandika belajar js'
// const arr = 'yaldriyan sandika'
// console.log(arr.split(' '))
// const split = string.split(" ")
// console.log(split)
// console.log(split.length)

// console.log(string.length)
// const trim = string.trim()
// console.log(trim)
// console.log(trim.length)



const contacts = require('./contacts')
const yargs = require('yargs/yargs')
const { hideBin } = require('yargs/helpers')
const { command } = require('yargs')
const { describe } = require('yargs')
const { demandOption } = require('yargs')
// const argv = console.log(process.argv[2])
const argv = yargs(hideBin(process.argv))
    .command({
        command: 'add',
        describe: 'Menambahkan contact baru',
        builder: {
            nama: {
                describe: 'Input name of target',
                demandOption: true,
                type: 'string'
            },
            telp: {
                describe: 'Input telp of target',
                demandOption: false,
                type: 'string'
            },
            email: {
                describe: 'Input email of target',
                demandOption: true,
                type: 'string'
            }
        },
        handler: function (argv) {
            contacts.simpanContact(argv.nama, argv.telp, argv.email)
        }
    })

    // .demandCommand()
    // .help()
    // .parse()

.command({
    command : 'list',
    describe : 'Menampilkan list kontak',
    handler : function() {
        contacts.listContact()
    }
})

.command( {
    command : 'detail',
    describe : 'Cek detail target',
    builder : {
        nama : {
            describe : 'Input name of target',
            demandOption : 'true',
            type : 'string'
        }
    },
    handler : function (argv) {
        contacts.detailContact(argv.nama)
    }
})

.command({
    command : 'remove',
    describe : 'Menghapus kontak yang terpilih',
    builder : {
        nama : {
            describe : 'Input your name',
            demandOption : 'true',
            type : 'string',
        }
    },
    handler : function(argv) {

        contacts.removeContact(argv.nama)
    }
})

.demandCommand()
.help()
.parse()

// const main = async () => {
//     const name = await contacts.pertanyaan('Silahkan Masukan Nama :')
//     const telp = await contacts.pertanyaan('Silahkan Masukan No. telp :')
//     const email = await contacts.pertanyaan('Silahkan Masukan Email :')

//     contacts.simpanContact(name, telp, email)
// }

// main()