// Signup Controller
alumniApp.controller('SignupController', ['$scope', '$location', 'AuthService', 
function($scope, $location, AuthService) {
    $scope.signupForm = {};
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
    
    $scope.signup = function() {
        if ($scope.signupForm.fullName && 
            $scope.signupForm.email && 
            $scope.signupForm.password && 
            $scope.signupForm.password === $scope.signupForm.confirmPassword &&
            $scope.signupForm.agreeTerms) {
            AuthService.signup($scope.signupForm);
            $location.path('/dashboard');
        } else {
            alert('Please fill all fields and agree to terms & conditions');
        }
    };
}]);
