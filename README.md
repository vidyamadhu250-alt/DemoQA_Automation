DemoQA Playwright Automation Project
About the Project
This is my capstone project for learning and practising Playwright automation using JavaScript. I have automated different modules of the DemoQA website using Playwright.

In this project, I have used the Page Object Model (POM) to keep page locators and actions separate from test cases. I have also used JSON files for test data, environment variables for the base URL, reusable fixtures, and Allure reporting.

Website: https://demoqa.com
Tools and Technologies Used
- JavaScript
- Playwright
- Node.js
- npm
- dotenv
- Allure Report
- Visual Studio Code
Project Folder Structure
DemoQA_Automation/
│
├── pages/                 # Page classes and locators
├── tests/                 # Test case files
├── fixtures/              # Custom Playwright fixtures
├── utils/                 # Reusable helper functions
├── test-data/             # JSON test data and test files
├── screenshots/           # Failure screenshots, videos and traces
│
├── .env                   # Base URL configuration (local file)
├── .env.example            # Sample environment configuration
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
Requirements
Please install the following before running the project:
- Node.js
- npm
- Visual Studio Code (or another code editor)
How to Run the Project
1. Clone the repository
git clone (https://github.com/vidyamadhu250-alt/DemoQA_Automation)
2. Open the project folder
cd DemoQA_Automation
3. Install the dependencies
npm install
4. Install the Playwright browser
npx playwright install chromium
5. Configure the base URL
Create a .env file in the project folder and add:
BASE_URL=https://demoqa.com
The .env file is kept locally and is not pushed to GitLab. I have included .env.example as a sample configuration file.
6. Run all test cases
npx playwright test --headed --workers=1 --retries=0
To run only the Practice Form test file:
npx playwright test tests/practiceForm.spec.js --headed --workers=1 --retries=0
Allure Report
After running the tests, use the following command to generate the Allure report:
npx allure generate allure-results --clean -o allure-report
To open the report:
npx allure open allure-report
The report shows the test execution results. Screenshots, videos and traces are captured for failed tests to help identify the issue.
Test Execution Result
In my latest complete test run, I executed 72 test cases.
- Total test cases: 72
- Passed: 71
- Failed: 1
The failed test is Verify Close button functionality after successful submission in the Practice Form module.

Expected result: The confirmation modal should close when the Close button is clicked.

Actual result: The confirmation modal remains visible after clicking the Close button. I also checked this behaviour manually on the website. Playwright saved the screenshot, video and trace for this failure.

All the other 71 test cases passed in the latest execution.
Project Requirements Covered
- Created separate page classes and test files using the Page Object Model.
- Stored test data in JSON files.
- Configured the base URL using a .env file.
- Used reusable fixtures and helper functions.
- Configured automatic screenshot, video and trace capture for failed tests.
- Integrated Allure reporting to view test execution results.
GitLab Repository
GitLab Repository URL: https://github.com/vidyamadhu250-alt/DemoQA_Automation
