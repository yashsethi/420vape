import requests
import sys
import json
from datetime import datetime

class VapeStoreAPITester:
    def __init__(self, base_url="https://space420vape.preview.emergentagent.com"):
        self.base_url = base_url
        self.token = None
        self.admin_token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_result(self, test_name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {test_name} - PASSED")
        else:
            print(f"❌ {test_name} - FAILED: {details}")
        
        self.test_results.append({
            "test": test_name,
            "success": success,
            "details": details
        })

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/api/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if headers:
            test_headers.update(headers)
        
        if self.token and 'Authorization' not in test_headers:
            test_headers['Authorization'] = f'Bearer {self.token}'

        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            details = f"Status: {response.status_code}"
            
            if not success:
                details += f", Expected: {expected_status}"
                try:
                    error_data = response.json()
                    details += f", Response: {error_data}"
                except:
                    details += f", Response: {response.text[:200]}"
            
            self.log_result(name, success, details)
            
            if success:
                try:
                    return response.json()
                except:
                    return {}
            return None

        except Exception as e:
            self.log_result(name, False, f"Exception: {str(e)}")
            return None

    def test_user_registration(self):
        """Test user registration"""
        test_email = f"test_{datetime.now().strftime('%H%M%S')}@test.com"
        user_data = {
            "email": test_email,
            "password": "test123",
            "full_name": "Test User"
        }
        
        response = self.run_test(
            "User Registration",
            "POST",
            "auth/register",
            200,
            data=user_data,
            headers={}
        )
        
        if response and 'access_token' in response:
            self.token = response['access_token']
            return True
        return False

    def test_user_login(self):
        """Test user login with provided credentials"""
        login_data = {
            "email": "test@test.com",
            "password": "test123"
        }
        
        response = self.run_test(
            "User Login",
            "POST",
            "auth/login",
            200,
            data=login_data,
            headers={}
        )
        
        if response and 'access_token' in response:
            self.token = response['access_token']
            return True
        return False

    def test_admin_login(self):
        """Test admin login"""
        admin_data = {
            "email": "admin@420vape.com",
            "password": "admin123"
        }
        
        response = self.run_test(
            "Admin Login",
            "POST",
            "auth/login",
            200,
            data=admin_data,
            headers={}
        )
        
        if response and 'access_token' in response:
            self.admin_token = response['access_token']
            return True
        return False

    def test_get_categories(self):
        """Test getting categories"""
        response = self.run_test(
            "Get Categories",
            "GET",
            "categories",
            200,
            headers={}
        )
        return response is not None

    def test_get_products(self):
        """Test getting products"""
        response = self.run_test(
            "Get Products",
            "GET",
            "products",
            200,
            headers={}
        )
        return response is not None and len(response) > 0

    def test_get_featured_products(self):
        """Test getting featured products"""
        response = self.run_test(
            "Get Featured Products",
            "GET",
            "products?featured=true",
            200,
            headers={}
        )
        return response is not None

    def test_search_products(self):
        """Test product search"""
        response = self.run_test(
            "Search Products",
            "GET",
            "products?search=vape",
            200,
            headers={}
        )
        return response is not None

    def test_get_user_profile(self):
        """Test getting user profile"""
        if not self.token:
            self.log_result("Get User Profile", False, "No auth token available")
            return False
            
        response = self.run_test(
            "Get User Profile",
            "GET",
            "auth/me",
            200
        )
        return response is not None

    def test_cart_operations(self):
        """Test cart operations"""
        if not self.token:
            self.log_result("Cart Operations", False, "No auth token available")
            return False

        # Get products first
        products_response = self.run_test(
            "Get Products for Cart Test",
            "GET",
            "products?limit=1",
            200,
            headers={}
        )
        
        if not products_response or len(products_response) == 0:
            self.log_result("Cart Operations", False, "No products available for cart test")
            return False

        product_id = products_response[0]['id']

        # Add to cart
        cart_data = {
            "product_id": product_id,
            "quantity": 2
        }
        
        add_response = self.run_test(
            "Add to Cart",
            "POST",
            "cart",
            200,
            data=cart_data
        )
        
        if not add_response:
            return False

        # Get cart
        cart_response = self.run_test(
            "Get Cart",
            "GET",
            "cart",
            200
        )
        
        if not cart_response:
            return False

        # Update cart item quantity
        if len(cart_response) > 0:
            cart_item_id = cart_response[0]['id']
            update_response = self.run_test(
                "Update Cart Item",
                "PUT",
                f"cart/{cart_item_id}?quantity=3",
                200
            )
            
            # Remove from cart
            self.run_test(
                "Remove from Cart",
                "DELETE",
                f"cart/{cart_item_id}",
                200
            )

        return True

    def test_admin_stats(self):
        """Test admin stats endpoint"""
        if not self.admin_token:
            self.log_result("Admin Stats", False, "No admin token available")
            return False
            
        # Temporarily use admin token
        original_token = self.token
        self.token = self.admin_token
        
        response = self.run_test(
            "Admin Stats",
            "GET",
            "admin/stats",
            200
        )
        
        # Restore original token
        self.token = original_token
        
        return response is not None

    def test_create_order(self):
        """Test order creation"""
        if not self.token:
            self.log_result("Create Order", False, "No auth token available")
            return False

        # Get products first
        products_response = self.run_test(
            "Get Products for Order Test",
            "GET",
            "products?limit=1",
            200,
            headers={}
        )
        
        if not products_response or len(products_response) == 0:
            self.log_result("Create Order", False, "No products available for order test")
            return False

        product = products_response[0]
        
        order_data = {
            "user_id": "test-user-id",
            "items": [{
                "product_id": product['id'],
                "product_name": product['name'],
                "quantity": 1,
                "price": product['base_price']
            }],
            "subtotal": product['base_price'],
            "shipping": 5.99,
            "tax": product['base_price'] * 0.08,
            "total": product['base_price'] + 5.99 + (product['base_price'] * 0.08),
            "shipping_address": {
                "full_name": "Test User",
                "address": "123 Test St",
                "city": "Test City",
                "state": "TS",
                "zip": "12345",
                "country": "USA"
            }
        }
        
        response = self.run_test(
            "Create Order",
            "POST",
            "orders",
            200,
            data=order_data
        )
        
        return response is not None

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting 420 Vape Store API Tests...")
        print("=" * 50)
        
        # Test user registration and login
        if not self.test_user_registration():
            print("⚠️  Registration failed, trying existing user login...")
            self.test_user_login()
        
        # Test admin login
        self.test_admin_login()
        
        # Test public endpoints
        self.test_get_categories()
        self.test_get_products()
        self.test_get_featured_products()
        self.test_search_products()
        
        # Test authenticated endpoints
        self.test_get_user_profile()
        self.test_cart_operations()
        self.test_create_order()
        
        # Test admin endpoints
        self.test_admin_stats()
        
        # Print summary
        print("\n" + "=" * 50)
        print(f"📊 Test Results: {self.tests_passed}/{self.tests_run} passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return 0
        else:
            print("❌ Some tests failed!")
            return 1

def main():
    tester = VapeStoreAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())