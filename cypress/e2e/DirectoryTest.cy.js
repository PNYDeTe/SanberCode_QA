import loginPage from "../support/loginPage"
import DirectoryPage from "../support/DirectoryPage"
import loginData from "../fixtures/loginData.json"
import directoryData from "../fixtures/directoryData.json"

describe("Verifikasi menu Directory", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/api/v2/directory/employees*").as("getEmployees")

    loginPage.masukHalamanLogin()
    loginPage.masukanUsername(loginData.usernameValid)
    loginPage.masukanPassword(loginData.passwordValid)
    loginPage.klikTombolLogin()
    DirectoryPage.bukaMenuDirectory()

    cy.wait("@getEmployees")
  })

  it("TC-dIR-001 - Membuka menu Directory dan menampilkan daftar karyawan", () => {
    DirectoryPage.verifikasiHalamanDirectory()
    DirectoryPage.verifikasiKartuTampil()
  })

  it("TC-DIR-002 - Pencarian karyawan menggunakan dropdown autocomplete", () => {
    DirectoryPage.ketikNamaKaryawan(directoryData.kataKunciNama)
    cy.wait("@getEmployees")
    DirectoryPage.pilihSaranDropdownPertama()
    DirectoryPage.klikSearch()

    cy.wait("@getEmployees")
    DirectoryPage.verifikasiKartuTampil()
  })

  it("TC-DIR-003 - Pencarian karyawan berdasarkan Job Title", () => {
    DirectoryPage.pilihJobTitle(directoryData.jabatan)
    DirectoryPage.klikSearch()

    cy.wait("@getEmployees")
    DirectoryPage.verifikasiKartuTampil()
  })

  it("TC-DIR-004 - Pencarian gagal dengan pesan Invalid jika nama tidak dipilih dari dropdown", () => {
    DirectoryPage.ketikNamaKaryawan(directoryData.namaManualSalah)
    DirectoryPage.klikSearch()
    DirectoryPage.verifikasiErrorInput(directoryData.pesanInvalid)
  })

  it("TC-DIR-005 - Pencarian karyawan berdasarkan Location", () => {
    DirectoryPage.pilihLocation(directoryData.lokasi)
    DirectoryPage.klikSearch()

    cy.wait("@getEmployees")
    DirectoryPage.verifikasiKartuTampil()
  })

  it("TC-DIR-007 - Input nama karyawan tidak terdaftar menampilkan No Records Found", () => {
    DirectoryPage.ketikNamaKaryawan(directoryData.namaTidakAda)
    cy.wait("@getEmployees")
    DirectoryPage.verifikasiDropdownKosong(directoryData.pesanNoRecords)
  })

  it("TC-DIR-009 - Klik kartu karyawan untuk menampilkan panel detail", () => {
    DirectoryPage.klikKartuKaryawanPertama()
    DirectoryPage.verifikasiDetailTampil()
  })

  it("TC-DIR-008 - Klik tombol Reset mengembalikan filter dan menutup panel detail", () => {
    DirectoryPage.klikKartuKaryawanPertama()
    DirectoryPage.verifikasiDetailTampil()
    DirectoryPage.klikReset()

    cy.wait("@getEmployees")
    DirectoryPage.verifikasiDetailTertutup()
  })
})