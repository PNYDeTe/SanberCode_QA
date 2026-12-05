class loginPage {
  // === ACTION ===
  masukHalamanLogin() {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
  }

  masukanUsername(nama) {
    cy.get('input[name="username"]').type(nama)
  }

  masukanPassword(kunci) {
    cy.get('input[name="password"]').type(kunci)
  }

  klikTombolLogin() {
    cy.get('button[type="submit"]').click()
  }

  klikLupaPassword() {
    cy.contains("Forgot your password?").click()
  }

  // === ASSERTION ===
  verifikasiDashboard() {
    cy.url().should("include", "/dashboard/index")
  }

  verifikasiAlertError(pesan) {
    cy.get(".oxd-alert-content-text").should("have.text", pesan)
  }

  verifikasiErrorRequired(jumlah) {
    cy.get(".oxd-input-field-error-message").should("have.length", jumlah)
  }

  verifikasiPasswordTersembunyi() {
    cy.get('input[name="password"]').should("have.attr", "type", "password")
  }

  verifikasiHalamanResetPassword() {
    cy.url().should("include", "/auth/requestPasswordResetCode")
  }
}

export default new loginPage()