// Profile Controller
alumniApp.controller('ProfileController', ['$scope', 'AuthService', '$location', function($scope, AuthService, $location) {
    
    // User profile data
    $scope.profile = {
        firstName: 'Juan',
        lastName: 'Dela Cruz',
        fullName: 'Juan C. Dela Cruz',
        email: 'juan.delacruz@email.com',
        phone: '+63 912 345 6789',
        address: '123 Main Street, Davao City, Philippines',
        graduationYear: 2015,
        degree: 'BS Computer Science',
        studentId: 'ADDU-2015-03247',
        currentCompany: 'Tech Corp Philippine',
        currentPosition: 'Software Engineer',
        bio: 'Passionate about technology and mentoring junior alumni.',
        avatar: 'https://via.placeholder.com/120/4c72b0/ffffff?text=JDC'
    };
    
    // Sidebar state
    $scope.sidebarOpen = false;
    $scope.toggleSidebar = function() {
        $scope.sidebarOpen = !$scope.sidebarOpen;
    };
    $scope.closeSidebar = function() {
        $scope.sidebarOpen = false;
    };
    
    $scope.editProfile = function() {
        alert('Edit Profile feature coming soon');
    };
    
    $scope.goToAcademicRecords = function() {
        $location.path('/academic-records');
    };
    
    $scope.goToCareerMilestones = function() {
        $location.path('/career-milestones');
    };

    // Navigate back to dashboard
    $scope.goBack = function() {
        $location.path('/dashboard');
    };
}]);
