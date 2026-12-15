
const { test, expect } = require('../fixtures/testFixtures');
const path = require('path');

const uploadFilePath = path.join(
  __dirname,
  '../test-data/sampleUpload.txt'
);

test.describe('DemoQA Upload and Download Module', () => {

  test.beforeEach(async ({ uploadDownloadPage }) => {
    await uploadDownloadPage.navigate();
  });

  // Test 1: Verify file upload
  test('Verify successful file upload', async ({ uploadDownloadPage }) => {
    await uploadDownloadPage.uploadFile(uploadFilePath);

    await expect(uploadDownloadPage.uploadedFilePath)
      .toContainText('sampleUpload.txt');
  });

  // Test 2: Verify file download
//   test('Verify file download', async ({ uploadDownloadPage }) => {
//     const download = await uploadDownloadPage.downloadFile();

//     expect(download.suggestedFilename()).toBeTruthy();
//     expect(await download.failure()).toBeNull();
//   });


test('Verify file download', async ({ uploadDownloadPage }) => {
  const download = await uploadDownloadPage.downloadFile();

  const downloadPath = path.join(
    __dirname,
    '../test-data/downloads',
    download.suggestedFilename()
  );

  await download.saveAs(downloadPath);

  expect(download.suggestedFilename()).toBeTruthy();
  expect(await download.failure()).toBeNull();

  console.log('Downloaded file saved at:', downloadPath);
});


});
