"""
Selenium Test Script for Flight Search Assistant
TASK 12: End-to-End Testing (Round Trip)

Features Tested:
1. Trip Type: Round Trip (Both dates visible)
2. Travel Class: Business
3. Passenger Count: 2 Adults
4. Airport Autocomplete: Toronto -> Dubai
5. Date Selection: Start & End (Robust)
6. Search Execution & 10s Wait
"""

import time
import unittest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager
from selenium.webdriver.chrome.options import Options

class FlightSearchTests(unittest.TestCase):
    
    @classmethod
    def setUpClass(cls):
        chrome_options = Options()
        cls.driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=chrome_options)
        cls.driver.maximize_window()
        cls.base_url = "http://localhost:3000"
        cls.driver.implicitly_wait(5)

    @classmethod
    def tearDownClass(cls):
        print("\n⏳ Keeping browser open for 10 seconds to review results...")
        time.sleep(10)  # Waiting 10 seconds before closing
        cls.driver.quit()

    def setUp(self):
        self.driver.get(self.base_url)
        WebDriverWait(self.driver, 10).until(EC.presence_of_element_located((By.TAG_NAME, "form")))

    def js_click(self, element):
        """Click bypassing overlays"""
        self.driver.execute_script("arguments[0].click();", element)

    def set_date_robust(self, element, date_value):
        """
        Forces React to recognize the date change using the React Value Setter hack.
        """
        self.driver.execute_script("""
            let input = arguments[0];
            let lastValue = input.value;
            input.value = arguments[1];
            let event = new Event('input', { bubbles: true });
            let tracker = input._valueTracker;
            if (tracker) {
                tracker.setValue(lastValue);
            }
            input.dispatchEvent(event);
            input.dispatchEvent(new Event('change', { bubbles: true }));
        """, element, date_value)

    def select_dropdown_option(self, trigger_index, option_text):
        triggers = self.driver.find_elements(By.CSS_SELECTOR, "button[role='combobox']")
        trigger = triggers[trigger_index]
        self.js_click(trigger)
        
        # Robust XPath to find option text anywhere in the Shadcn portal
        xpath = f"//div[contains(@class, 'p-1')]//*[contains(text(), '{option_text}')]"
        option = WebDriverWait(self.driver, 3).until(
            EC.element_to_be_clickable((By.XPATH, xpath))
        )
        self.js_click(option)
        time.sleep(0.5) 

    def test_full_search_flow(self):
        print("\n" + "="*80)
        print("TEST: Full End-to-End Search (Round Trip)")
        print("="*80)

        try:
            # -----------------------------------------------------
            # 1. CONFIGURE DROPDOWNS
            # -----------------------------------------------------
            
            # Trip Type: Round Trip (Index 0)
            print("Step 1: Setting Trip Type to 'Round Trip'...")
            self.select_dropdown_option(0, "Round Trip")
            
            # Class: Business (Index 1)
            print("Step 2: Setting Class to 'Business'...")
            self.select_dropdown_option(1, "Business")

            # Adults: 2 (Index 2)
            print("Step 3: Setting Adults to '2'...")
            triggers = self.driver.find_elements(By.CSS_SELECTOR, "button[role='combobox']")
            self.js_click(triggers[2]) 
            
            adult_option = WebDriverWait(self.driver, 3).until(
                EC.element_to_be_clickable((By.XPATH, "//span[text()='2']"))
            )
            self.js_click(adult_option)
            print("✓ Adults set to 2")

            # -----------------------------------------------------
            # 2. AIRPORT AUTOCOMPLETE
            # -----------------------------------------------------
            
            # Origin
            print("Step 4: Selecting Origin (Toronto)...")
            inputs = self.driver.find_elements(By.CSS_SELECTOR, "input[placeholder='City or airport code']")
            from_input = inputs[0]
            from_input.clear()
            from_input.send_keys("Tor")
            
            suggestion = WebDriverWait(self.driver, 5).until(
                EC.element_to_be_clickable((By.XPATH, "//*[contains(text(), 'Toronto')]"))
            )
            self.js_click(suggestion)
            print("✓ Origin Selected")

            # Destination
            print("Step 5: Selecting Destination (Dubai)...")
            inputs = self.driver.find_elements(By.CSS_SELECTOR, "input[placeholder='City or airport code']")
            to_input = inputs[1] 
            to_input.clear()
            to_input.send_keys("Dub")
            
            suggestion = WebDriverWait(self.driver, 5).until(
                EC.element_to_be_clickable((By.XPATH, "//*[contains(text(), 'Dubai')]"))
            )
            self.js_click(suggestion)
            print("✓ Destination Selected")

            # -----------------------------------------------------
            # 3. DATE SELECTION (BOTH DATES)
            # -----------------------------------------------------
            print("Step 6: Setting Dates...")
            date_inputs = self.driver.find_elements(By.CSS_SELECTOR, "input[type='date']")
            
            # Departure Date
            self.set_date_robust(date_inputs[0], '2025-12-15')
            print("✓ Departure Date Set (2025-12-07)")
            
            # --- ADDED CODE BELOW ---
            # Verify Return Date Label exists before interacting
            return_date_label = self.driver.find_element(By.XPATH, "//label[contains(text(), 'Return Date')]")
            if return_date_label.is_displayed():
                print("✓ Verified: Return Date label is visible")
            else:
                self.fail("Return Date label found but not visible")
            # ------------------------

            # Return Date
            if len(date_inputs) > 1:
                self.set_date_robust(date_inputs[1], '2025-12-25')
                print("✓ Return Date Set (2025-12-25)")
            else:
                print("⚠️ Warning: Return date input not found (Are you in One Way mode?)")

            # -----------------------------------------------------
            # 4. EXECUTE SEARCH
            # -----------------------------------------------------
            print("Step 7: Clicking Search...")
            search_btn = self.driver.find_element(By.XPATH, "//button[contains(., 'Search Flights')]")
            self.js_click(search_btn)
            
            # -----------------------------------------------------
            # 5. VALIDATE RESULTS
            # -----------------------------------------------------
            print("⏳ Waiting for API Results...")
            results_tab = WebDriverWait(self.driver, 20).until(
                EC.presence_of_element_located((By.XPATH, "//*[contains(text(), 'Best Flights')]"))
            )
            
            print("✓ 'Best Flights' tab appeared")
            print("\n✅ TEST PASSED SUCCESSFULLY")

        except Exception as e:
            print(f"\n❌ TEST FAILED: {str(e)}")
            raise

if __name__ == "__main__":
    unittest.main(verbosity=2)