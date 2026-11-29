describe ("Verifikasi Fungsi Login", () => {
    it("TC-LOG-001: Login berhasil dengan Username dan Password valid", () => {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    cy.get("input[placeholder='Username']").type("Admin");
    cy.get("input[placeholder='Password']").type("admin123");
    cy.get("button[type='submit']").click();
    cy.url().should("include", "dashboard");
  });

  it("TC-LOG-002: Login gagal ketika Username valid namun Password salah", () => {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    cy.get("input[placeholder='Username']").type("Admin");
    cy.get("input[placeholder='Password']").type("SalahPass123");
    cy.get("button[type='submit']").click();
    cy.get('.oxd-alert-content > .oxd-text').should('include.text', 'Invalid credentials');
  });

  it("TC-LOG-003: Login gagal ketika Username tidak terdaftar di sistem", () => {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    cy.get("input[placeholder='Username']").type("UserTidakTerdaftar");
    cy.get("input[placeholder='Password']").type("admin123");
    cy.get("button[type='submit']").click();
    cy.get('.oxd-alert-content > .oxd-text').should('include.text', 'Invalid credentials');
  });

  it("TC-LOG-004: Login gagal ketika Username dan Password dikosongkan", () => {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    cy.get("button[type='submit']").click();
    cy.get(':nth-child(2) > .oxd-input-group > .oxd-text').should('include.text', 'Required');
    cy.get(':nth-child(3) > .oxd-input-group > .oxd-text').should('include.text', 'Required');
  });

    it("TC-LOG-005: Login gagal ketika Username diisi namun Password kosong", () => {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    cy.get("input[placeholder='Username']").type("Admin");
    cy.get("button[type='submit']").click();
    cy.get(':nth-child(3) > .oxd-input-group > .oxd-text').should('include.text', 'Required');
  });

  it("TC-LOG-006: Login gagal ketika Username kosong namun Password diisi", () => {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    cy.get("input[placeholder='Password']").type("admin123");
    cy.get("button[type='submit']").click();
    cy.get(':nth-child(2) > .oxd-input-group > .oxd-text').should('include.text', 'Required');
  });

  it("TC-LOG-007: Login gagal ketika Password tidak sesuai huruf besar/kecil ", () => {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    cy.get("input[placeholder='Username']").type("Admin");
    cy.get("input[placeholder='Password']").type("ADMIN123");
    cy.get("button[type='submit']").click();
    cy.get('.oxd-alert-content > .oxd-text').should('include.text', 'Invalid credentials');
  });

    it("TC-LOG-008: Karakter pada field Password tersembunyi saat diketik", () => {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    cy.get("input[placeholder='Password']").type("admin123");
    cy.get("input[placeholder='Password']").should('have.attr', 'type', 'password');
  });
  
  it("TC-LOG-009: Login berhasil dengan menekan tombol Enter setelah mengisi kredensial valid", () => {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    cy.get("input[placeholder='Username']").type("Admin");
    cy.get("input[placeholder='Password']").type("admin123{enter}");
    cy.url().should("include", "dashboard");
  });
})
describe ("Verifikasi Fungsi Reset Pasword di halaman Login", () => {
  it("TC-LOG-010: Klik tautan Forgot your password mengarahkan ke halaman Reset Password", () => {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    cy.get('.orangehrm-login-forgot > .oxd-text').click();
    cy.url().should('include', 'requestPasswordResetCode');
  });

  it("TC-LOG-011: Klik tombol Cancel pada halaman Reset Password kembali ke halaman Login", () => {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    cy.get('.orangehrm-login-forgot > .oxd-text').click();
    cy.get('.oxd-button--ghost').click();
    cy.url().should('include', 'auth/login');
  });
})

describe ("Verifikasi Fungsi Lainnya di halaman Login", () => {
  it("TC-LOG-012: User berhasil membuka Website Perusahaan melalui halaman Login", () => {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    cy.get(':nth-child(2) > a').click();
    cy.url().should('include', 'orangehrm');
  });
})