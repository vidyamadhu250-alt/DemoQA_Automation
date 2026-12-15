# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceForm.spec.js >> DemoQA Practice Form Module >> Verify Close button functionality after successful submission
- Location: tests\practiceForm.spec.js:132:3

# Error details

```
Error: expect(locator).not.toBeVisible() failed

Locator:  locator('.modal-content')
Expected: not visible
Received: visible
Timeout:  5000ms

Call log:
  - Expect "not toBeVisible" locator('.modal-content') with timeout 5000ms
  - waiting for locator('.modal-content')
    13 × locator resolved to <div class="modal-content">…</div>
       - unexpected value "visible"

```

```yaml
- text: Thanks for submitting the form
- table:
  - rowgroup
  - rowgroup
- button "Close"
```

# Test source

```ts
  50  |     await expect(practiceFormPage.modalTitle)
  51  |       .toHaveText('Thanks for submitting the form');
  52  |   });
  53  | 
  54  |   // TC 3: Verify mandatory field validation
  55  |   test('Verify validation when a mandatory field is missing', async ({ practiceFormPage }) => {
  56  |     const user = practiceFormData.validUser;
  57  | 
  58  |     await practiceFormPage.lastName.fill(user.lastName);
  59  |     await practiceFormPage.email.fill(user.email);
  60  |     await practiceFormPage.mobile.fill(user.mobile);
  61  |     await practiceFormPage.selectGender(user.gender);
  62  | 
  63  |     await practiceFormPage.submitForm();
  64  | 
  65  |     const firstNameRequired = await practiceFormPage.firstName.evaluate(
  66  |       element => element.validity.valueMissing
  67  |     );
  68  | 
  69  |     expect(firstNameRequired).toBe(true);
  70  |     await expect(practiceFormPage.confirmationModal).not.toBeVisible();
  71  |   });
  72  | 
  73  |   // TC 4: Verify email and mobile validation
  74  |   test('Verify email and mobile number validation', async ({ practiceFormPage }) => {
  75  |     const invalidUser = practiceFormData.invalidUser;
  76  | 
  77  |     await practiceFormPage.firstName.fill('Arun');
  78  |     await practiceFormPage.lastName.fill('Menon');
  79  |     await practiceFormPage.email.fill(invalidUser.email);
  80  |     await practiceFormPage.mobile.fill('123456789012');
  81  | 
  82  |     const emailIsValid = await practiceFormPage.email.evaluate(
  83  |       element => element.checkValidity()
  84  |     );
  85  | 
  86  |     expect(emailIsValid).toBe(false);
  87  | 
  88  |     await expect(practiceFormPage.mobile).toHaveAttribute('maxlength', '10');
  89  |     await expect(practiceFormPage.mobile).toHaveValue('1234567890');
  90  |   });
  91  | 
  92  |   // TC 5: Verify empty form submission
  93  |   test('Verify validation when all fields are empty and Submit is clicked', async ({ practiceFormPage }) => {
  94  |     await practiceFormPage.submitForm();
  95  | 
  96  |     const firstNameRequired = await practiceFormPage.firstName.evaluate(
  97  |       element => element.validity.valueMissing
  98  |     );
  99  | 
  100 |     const mobileRequired = await practiceFormPage.mobile.evaluate(
  101 |       element => element.validity.valueMissing
  102 |     );
  103 | 
  104 |     expect(firstNameRequired).toBe(true);
  105 |     expect(mobileRequired).toBe(true);
  106 | 
  107 |     await expect(practiceFormPage.confirmationModal).not.toBeVisible();
  108 |   });
  109 | 
  110 |   // TC 6: Verify submitting the form with only mandatory fields
  111 |   test('Verify submitting the form with only mandatory fields', async ({ practiceFormPage }) => {
  112 |     const user = practiceFormData.validUser;
  113 | 
  114 |     await practiceFormPage.fillPersonalDetails(
  115 |       user.firstName,
  116 |       user.lastName,
  117 |       user.email,
  118 |       user.mobile
  119 |     );
  120 | 
  121 |     await practiceFormPage.selectGender(user.gender);
  122 | 
  123 |     await practiceFormPage.submitForm();
  124 | 
  125 |     await expect(practiceFormPage.confirmationModal).toBeVisible();
  126 | 
  127 |     await expect(practiceFormPage.modalTitle)
  128 |       .toHaveText('Thanks for submitting the form');
  129 |   });
  130 | 
  131 |   // TC 7: Verify Close button functionality after form submission
  132 |   test('Verify Close button functionality after successful submission', async ({ practiceFormPage }) => {
  133 |     const user = practiceFormData.validUser;
  134 | 
  135 |     await practiceFormPage.fillPersonalDetails(
  136 |       user.firstName,
  137 |       user.lastName,
  138 |       user.email,
  139 |       user.mobile
  140 |     );
  141 | 
  142 |     await practiceFormPage.selectGender(user.gender);
  143 | 
  144 |     await practiceFormPage.submitForm();
  145 | 
  146 |     await expect(practiceFormPage.confirmationModal).toBeVisible();
  147 | 
  148 |     await practiceFormPage.closeConfirmationModal();
  149 | 
> 150 |     await expect(practiceFormPage.confirmationModal).not.toBeVisible();
      |                                                          ^ Error: expect(locator).not.toBeVisible() failed
  151 |   });
  152 | 
  153 | });
  154 | 
```