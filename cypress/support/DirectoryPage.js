class DirectoryPage {
  // === ACTION ===
  bukaMenuDirectory() {
    cy.contains(".oxd-main-menu-item", "Directory").click()
  }

  ketikNamaKaryawan(nama) {
    cy.get(".oxd-autocomplete-text-input input").type(nama)
  }

  pilihSaranDropdownPertama() {
    cy.get(".oxd-autocomplete-option").first().click()
  }

  pilihJobTitle(jabatan) {
    cy.get(".oxd-select-text").eq(0).click()
    cy.contains(".oxd-select-option", jabatan).click()
  }

  pilihLocation(lokasi) {
    cy.get(".oxd-select-text").eq(1).click()
    cy.contains(".oxd-select-option", lokasi).click()
  }

  klikSearch() {
    cy.get('button[type="submit"]').click()
  }

  klikReset() {
    cy.get('button[type="reset"]').click()
  }

  klikKartuKaryawanPertama() {
    cy.get(".orangehrm-directory-card").first().click()
  }

  // === ASSERTION ===
  verifikasiHalamanDirectory() {
    cy.url().should("include", "/directory/viewDirectory")
  }

  verifikasiKartuTampil() {
    cy.get(".orangehrm-directory-card").should("be.visible")
  }

  verifikasiErrorInput(pesan) {
    cy.get(".oxd-input-field-error-message").should("have.text", pesan)
  }

  verifikasiDropdownKosong(pesan) {
    cy.get(".oxd-autocomplete-dropdown").should("contain", pesan)
  }

  verifikasiDetailTampil() {
    cy.get(".orangehrm-corporate-directory-sidebar").should("be.visible")
  }

  verifikasiDetailTertutup() {
    cy.get(".orangehrm-corporate-directory-sidebar").should("not.exist")
  }
}

export default new DirectoryPage()