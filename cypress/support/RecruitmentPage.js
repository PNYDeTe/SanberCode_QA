class RecruitmentPage {
  // === ACTION ===
  bukaMenuRecruitment() {
    cy.contains(".oxd-main-menu-item", "Recruitment").click()
  }

  klikAdd() {
    cy.contains("button", "Add").click()
  }

  masukanFirstName(nama) {
    cy.get('input[name="firstName"]').type(nama)
  }

  masukanLastName(nama) {
    cy.get('input[name="lastName"]').type(nama)
  }

  masukanEmail(email) {
    cy.contains(".oxd-input-group", "Email").find("input").type(email)
  }

  klikSave() {
    cy.get('button[type="submit"]').click()
  }

 masukanTanggalDari(tanggal) {
    cy.get('input[placeholder="From"]').type(tanggal)
  }

  masukanTanggalSampai(tanggal) {
    cy.get('input[placeholder="To"]').type(tanggal)
    cy.get(".oxd-table-filter-header-title").click() 
  }

  pilihStatus(status) {
    cy.contains(".oxd-input-group", "Status").find(".oxd-select-text").click()
    cy.contains(".oxd-select-option", status).click()
  }

  klikSearch() {
    cy.get('button[type="submit"]').click()
  }

  hapusKandidatPertama() {
    cy.get(".oxd-table-body .oxd-table-card .bi-trash").first().click({ force: true })
    cy.contains("button", "Yes, Delete").click()
  }

  bukaTabVacancies() {
    cy.contains(".oxd-topbar-body-nav-tab", "Vacancies").click()
  }

  // === ASSERTION ===
  verifikasiHalamanCandidates() {
    cy.url().should("include", "/recruitment/viewCandidates")
  }

  verifikasiToast(pesan) {
    cy.get(".oxd-toast").should("contain", pesan)
  }

  verifikasiErrorRequired(jumlah) {
    cy.get(".oxd-input-field-error-message").should("have.length", jumlah)
  }

  verifikasiPesanError(pesan) {
    cy.get(".oxd-input-field-error-message").should("contain", pesan)
  }

  verifikasiTabelTampil() {
    cy.get(".oxd-table-body .oxd-table-card").should("be.visible")
  }

  verifikasiHalamanVacancies() {
    cy.url().should("include", "/recruitment/viewJobVacancy")
  }
}

export default new RecruitmentPage()