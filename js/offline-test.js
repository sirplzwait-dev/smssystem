/* SAGUN MANAGEMENT SYSTEM
   Production Mode: Offline Test Disabled
   यह फाइल Service Worker या Browser Cache को डिलीट नहीं करेगी।
*/

window.OFFLINE_TEST_MODE = false;

try {
    delete window.TEST_USER_ID;
} catch (error) {
    window.TEST_USER_ID = undefined;
}

console.log("Sagun: Production mode enabled.");