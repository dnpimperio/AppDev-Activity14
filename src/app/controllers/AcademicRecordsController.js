// Academic Records Controller
alumniApp.controller('AcademicRecordsController', ['$scope', '$location', 'DataService',
function($scope, $location, DataService) {
    
    // User profile data
    $scope.profile = {
        fullName: 'Juan C. Dela Cruz',
        degree: 'Bachelor of Science in Computer Science',
        studentId: 'ADDU-2015-03247',
        avatar: 'https://via.placeholder.com/120/4c72b0/ffffff?text=JDC'
    };
    
    // Academic Records
    $scope.academicRecords = {
        studentId: 'ADDU-2015-03247',
        degree: 'Bachelor of Science in Computer Science',
        honors: [
            { title: 'Cum Laude', icon: '🏅' },
            { title: 'Dean\'s Lister (6 semesters)', icon: '⭐' }
        ]
    };
    
    // Navigation functions
    $scope.goBack = function() {
        $location.path('/profile');
    };
    
    $scope.useForApplications = function() {
        alert('Using academic records for applications');
    };
    
    $scope.requestUpdate = function() {
        alert('Requesting record update');
    };
    
    $scope.editProfile = function() {
        alert('Edit Profile feature coming soon');
    };
}]);
