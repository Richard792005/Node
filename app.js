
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
                describe: 'Nama',
                demandOption: true,
                type: 'string'
            },
            telp: {
                describe: 'Nama',
                demandOption: false,
                type: 'string'
            },
            email: {
                describe: 'Nama',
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
            describe : 'nama',
            demandOption : 'true',
            type : 'string'
        }
    },
    handler : function (argv) {
        contacts.detailContact(argv.nama)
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