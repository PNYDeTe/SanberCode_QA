import loginPage from "../support/loginPage"
import RecruitmentPage from "../support/RecruitmentPage"
import loginData from "../fixtures/loginData.json"
import recruitmentData from "../fixtures/RecruitmentData"

describe("Verifikasi menu Recruitment", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/api/v2/recruitment/candidates*").as("getCandidates")

    loginPage.masukHalamanLogin()
    loginPage.masukanUsername(loginData.usernameValid)
    loginPage.masukanPassword(loginData.passwordValid)
    loginPage.klikTombolLogin()
    RecruitmentPage.bukaMenuRecruitment()

    cy.wait("@getCandidates")
  })

  it("TC-REC-001 - Membuka menu Recruitment dan menampilkan halaman Candidates", () => {
    RecruitmentPage.verifikasiHalamanCandidates()
    RecruitmentPage.verifikasiTabelTampil()
  })

  it("TC-REC-002 - Menambahkan kandidat baru dengan data valid", () => {
    cy.intercept("POST", "**/api/v2/recruitment/candidates").as("addCandidate")

    RecruitmentPage.klikAdd()
    RecruitmentPage.masukanFirstName(recruitmentData.firstName)
    RecruitmentPage.masukanLastName(recruitmentData.lastName)
    RecruitmentPage.masukanEmail(recruitmentData.emailValid)
    RecruitmentPage.klikSave()

    cy.wait("@addCandidate")
    RecruitmentPage.verifikasiToast(recruitmentData.pesanSimpan)
  })

  it("TC-REC-003 - Validasi wajib isi saat form Add Candidate kosong", () => {
    RecruitmentPage.klikAdd()
    RecruitmentPage.klikSave()
    RecruitmentPage.verifikasiErrorRequired(3)
  })

  it("TC-REC-004 - Validasi format email saat input tanpa simbol @", () => {
    RecruitmentPage.klikAdd()
    RecruitmentPage.masukanEmail(recruitmentData.emailSalah)
    RecruitmentPage.verifikasiPesanError(recruitmentData.pesanEmailSalah)
  })

  it("TC-REC-008 - Validasi rentang tanggal From lebih baru dari To", () => {
    RecruitmentPage.masukanTanggalDari(recruitmentData.tanggalDari)
    RecruitmentPage.masukanTanggalSampai(recruitmentData.tanggalSampai)
    RecruitmentPage.klikSearch()
    RecruitmentPage.verifikasiPesanError(recruitmentData.pesanTanggalSalah)
  })

  it("TC-REC-009 - Filter daftar kandidat berdasarkan Status", () => {
    RecruitmentPage.pilihStatus(recruitmentData.statusKandidat)
    RecruitmentPage.klikSearch()

    cy.wait("@getCandidates")
    RecruitmentPage.verifikasiTabelTampil()
  })

  it("TC-REC-012 - Menghapus data kandidat dari tabel", () => {
    cy.intercept("DELETE", "**/api/v2/recruitment/candidates").as("deleteCandidate")

    RecruitmentPage.hapusKandidatPertama()

    cy.wait("@deleteCandidate")
    RecruitmentPage.verifikasiToast(recruitmentData.pesanHapus)
  })

  it("TC-REC-013 - Membuka tab Vacancies dan filter berdasarkan Status", () => {
    cy.intercept("GET", "**/api/v2/recruitment/vacancies*").as("getVacancies")

    RecruitmentPage.bukaTabVacancies()
    cy.wait("@getVacancies")

    RecruitmentPage.pilihStatus(recruitmentData.statusVacancy)
    RecruitmentPage.klikSearch()

    cy.wait("@getVacancies")
    RecruitmentPage.verifikasiHalamanVacancies()
  })
})