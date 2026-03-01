describe('Login Flow', () => {

  beforeEach(() => {
    // Visita la página de login antes de cada test
    cy.visit('/login')
  })

  it('Debe mostrar errores si el formulario está vacío', () => {
    // Click sin llenar nada
    // cy.contains('Iniciar sesión').click()
    cy.get('button[type="submit"]').click()

    // Verifica errores de validación (Zod)
    cy.contains('El usuario es obligatorio').should('exist')
    cy.contains('La contraseña es obligatoria').should('exist')
  })

  
  it('Debe loguear correctamente con credenciales válidas', () => {

    // Solo escuchamos el request, no lo mockeamos
    cy.intercept('POST', '**/auth/login').as('loginRequest')

    cy.get('input[name="user"]').type('miguel@example.com')
    cy.get('input[name="password"]').type('Wallet-2026')

    cy.get('button[type="submit"]').click()

    cy.wait('@loginRequest')
      .its('response.statusCode')
      .should('eq', 200)

    cy.url().should('include', '/dashboard')
  })

  it('Debe mostrar error si las credenciales son incorrectas', () => {

    cy.intercept('POST', '**/auth/login').as('loginRequest')

    cy.get('input[name="user"]').type('admin@test.com')
    cy.get('input[name="password"]').type('wrongpassword')

    cy.get('button[type="submit"]').click()

    cy.wait('@loginRequest')
      .its('response.statusCode')
      .should('eq', 401)

    cy.contains(/Usuario inválido|Contraseña incorrecta/i).should('exist')
  })

})