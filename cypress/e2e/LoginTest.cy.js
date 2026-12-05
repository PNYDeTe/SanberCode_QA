import loginPage from "../support/loginPage"
import loginData from "../fixtures/loginData.json"

describe("Verifikasi fungsi login", () => {
  it("TC-LOG-001 - Login dengan username dan password valid", () => {
    cy.intercept("POST", "**/auth/validate").as("loginReq")

    loginPage.masukHalamanLogin()
    loginPage.masukanUsername(loginData.usernameValid)
    loginPage.masukanPassword(loginData.passwordValid)
    loginPage.klikTombolLogin()

    cy.wait("@loginReq")
    loginPage.verifikasiDashboard()
  })

  it("TC-LOG-002 - Login gagal ketika password salah", () => {
    cy.intercept("POST", "**/auth/validate").as("loginReq")

    loginPage.masukHalamanLogin()
    loginPage.masukanUsername(loginData.usernameValid)
    loginPage.masukanPassword(loginData.passwordSalah)
    loginPage.klikTombolLogin()

    cy.wait("@loginReq")
    loginPage.verifikasiAlertError(loginData.pesanInvalid)
  })

  it("TC-LOG-003 - Login gagal ketika username tidak terdaftar", () => {
    cy.intercept("POST", "**/auth/validate").as("loginReq")

    loginPage.masukHalamanLogin()
    loginPage.masukanUsername(loginData.usernameSalah)
    loginPage.masukanPassword(loginData.passwordValid)
    loginPage.klikTombolLogin()

    cy.wait("@loginReq")
    loginPage.verifikasiAlertError(loginData.pesanInvalid)
  })

  it("TC-LOG-004 - Login gagal ketika username dan password kosong", () => {
    loginPage.masukHalamanLogin()
    loginPage.klikTombolLogin()
    loginPage.verifikasiErrorRequired(2)
  })

  it("TC-LOG-005 - Login gagal ketika password dikosongkan", () => {
    loginPage.masukHalamanLogin()
    loginPage.masukanUsername(loginData.usernameValid)
    loginPage.klikTombolLogin()
    loginPage.verifikasiErrorRequired(1)
  })

  it("TC-LOG-006 - Login gagal ketika username dikosongkan", () => {
    loginPage.masukHalamanLogin()
    loginPage.masukanPassword(loginData.passwordValid)
    loginPage.klikTombolLogin()
    loginPage.verifikasiErrorRequired(1)
  })

  it("TC-LOG-008 - Karakter pada field password tersembunyi", () => {
    loginPage.masukHalamanLogin()
    loginPage.masukanPassword(loginData.passwordValid)
    loginPage.verifikasiPasswordTersembunyi()
  })

  it("TC-LOG-009 - Klik Forgot your password mengarahkan ke halaman Reset Password", () => {
    cy.intercept("GET", "**/auth/requestPasswordResetCode").as("resetReq")

    loginPage.masukHalamanLogin()
    loginPage.klikLupaPassword()

    cy.wait("@resetReq")
    loginPage.verifikasiHalamanResetPassword()
  })
})