// Career Milestones Controller
alumniApp.controller('CareerMilestonesController', ['$scope', '$location', 'DataService', function($scope, $location, DataService) {
    
    // User profile data
    $scope.profile = {
        fullName: 'Juan C. Dela Cruz',
        degree: 'Bachelor of Science in Computer Science',
        avatar: 'https://via.placeholder.com/120/4c72b0/ffffff?text=JDC'
    };
    
    // Career Milestones
    $scope.careerMilestones = [
        { 
            title: 'Software Engineer', 
            company: 'Tech Corp Philippine',
            dates: '2023 – Present',
            description: 'Leading full-stack development of enterprise web applications using React and Node.js.',
            icon: '💼'
        },
        { 
            title: 'Junior Developer', 
            company: 'StartUp Davao Inc',
            dates: '2019 - 2023',
            description: 'Built mobile-first web apps and REST APIs for local government digital services.',
            icon: '💼'
        },
        { 
            title: 'IT Intern', 
            company: 'Ateneo de Davao University',
            dates: '2015 - 2016',
            description: 'Assisted in maintaining the university\'s student portal and internal tools.',
            icon: '💼'
        }
    ];
    
    // Navigation functions
    $scope.goBack = function() {
        $location.path('/profile');
    };
    
    $scope.addMilestone = function() {
        alert('Add Career Milestone feature coming soon');
    };
    
    $scope.editMilestone = function(milestone) {
        alert('Edit milestone: ' + milestone.title);
    };
    
    $scope.deleteMilestone = function(index) {
        if (confirm('Delete this milestone?')) {
            $scope.careerMilestones.splice(index, 1);
        }
    };
}]);
