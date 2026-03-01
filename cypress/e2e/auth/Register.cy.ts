describe('Register Flow', () => {

  beforeEach(() => {
    cy.visit('/register')
  })


  it('Debe mostrar errores si el formulario está vacío', () => {

    cy.get('button[type="submit"]').click()

    cy.contains(/obligatorio/i).should('exist')
    cy.contains(/obligatoria/i).should('exist')
  })


  it('Debe registrarse correctamente con datos válidos', () => {

    cy.intercept('POST', '**/auth/register').as('registerRequest')

    cy.get('input[name="firstName"]').clear().type('Alan')
    cy.get('input[name="lastName"]').clear().type('Brito')
    cy.get('input[name="birthDate"]').clear().type('1990-01-01')
    cy.get('input[name="email"]').clear().type('alan.brito@example.com')
    cy.get('input[name="password"]').clear().type('Wallet-2026')
    cy.get('input[name="passwordConfirmation"]').clear().type('Wallet-2026')

    cy.get('button[type="submit"]').click()

    cy.wait('@registerRequest')
      .its('response.statusCode')
      .should('eq', 201)

    cy.url().should('include', '/dashboard')
  })


  it('Debe mostrar error si existe error en la validación backend', () => {

    cy.intercept('POST', '**/auth/register').as('registerRequest')

    cy.get('input[name="firstName"]').clear().type('a')
    cy.get('input[name="lastName"]').clear().type('a')
    cy.get('input[name="birthDate"]').clear().type('1990-01-01')
    cy.get('input[name="email"]').clear().type('ab@example.com')
    cy.get('input[name="password"]').clear().type('Wallet-2026')
    cy.get('input[name="passwordConfirmation"]').clear().type('Wallet-2026')

    cy.get('button[type="submit"]').click()

    cy.wait('@registerRequest')
      .its('response.statusCode')
      .should('eq', 422) // Rails estándar

    cy.contains(/|error|inválido|Error de validación/i).should('exist')
  })

})