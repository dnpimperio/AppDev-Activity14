// Login Controller
alumniApp.controller('LoginController', ['$scope', '$location', 'AuthService', 
function($scope, $location, AuthService) {
    $scope.loginForm = {};
    $scope.passwordVisibility = {};
    
    $scope.togglePasswordVisibility = function(inputId) {
        var inputElement = document.getElementById(inputId);
        if (inputElement) {
            // Toggle the visibility state for this specific field
            $scope.passwordVisibility[inputId] = !$scope.passwordVisibility[inputId];
            
            if ($scope.passwordVisibility[inputId]) {
                inputElement.type = 'text';
            } else {
                inputElement.type = 'password';
            }
        }
    };
    
    $scope.login = function() {
        if ($scope.loginForm.email && $scope.loginForm.password) {
            AuthService.login($scope.loginForm.email, $scope.loginForm.password);
            $location.path('/dashboard');
        }
    };
}]);
