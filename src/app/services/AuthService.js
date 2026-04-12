// Authentication Service
alumniApp.factory('AuthService', ['$window', function($window) {
    return {
        // Check if user is logged in
        isLoggedIn: function() {
            return $window.localStorage.getItem('alumniToken') !== null;
        },
        
        // Get current user
        getCurrentUser: function() {
            var userString = $window.localStorage.getItem('currentUser');
            return userString ? JSON.parse(userString) : null;
        },
        
        // Login user
        login: function(email, password) {
            // Demo: just store token and user
            var user = {
                id: 1,
                email: email,
                name: 'John Alumni',
                avatar: 'assets/images/avatar-default.png'
            };
            $window.localStorage.setItem('alumniToken', 'demo-token-' + Date.now());
            $window.localStorage.setItem('currentUser', JSON.stringify(user));
            return true;
        },
        
        // Signup user
        signup: function(userData) {
            var user = {
                id: 2,
                email: userData.email,
                name: userData.fullName,
                avatar: 'assets/images/avatar-default.png'
            };
            $window.localStorage.setItem('alumniToken', 'demo-token-' + Date.now());
            $window.localStorage.setItem('currentUser', JSON.stringify(user));
            return true;
        },
        
        // Logout user
        logout: function() {
            $window.localStorage.removeItem('alumniToken');
            $window.localStorage.removeItem('currentUser');
        }
    };
}]);
