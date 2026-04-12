// Main Angular App Module
var alumniApp = angular.module('alumniApp', [
    'ngRoute',
    'ngMaterial',
    'ngAnimate',
    'ngAria',
    'ngMessages'
]);

// Configure routing
alumniApp.config(['$routeProvider', '$mdThemingProvider', function($routeProvider, $mdThemingProvider) {
    
    // Define routes
    $routeProvider
        .when('/login', {
            templateUrl: 'app/views/login.html',
            controller: 'LoginController'
        })
        .when('/signup', {
            templateUrl: 'app/views/signup.html',
            controller: 'SignupController'
        })
        .when('/dashboard', {
            templateUrl: 'app/views/dashboard.html',
            controller: 'DashboardController'
        })
        .when('/notifications', {
            templateUrl: 'app/views/notifications.html',
            controller: 'NotificationsController'
        })
        .when('/news', {
            templateUrl: 'app/views/news.html',
            controller: 'NewsController'
        })
        .when('/profile', {
            templateUrl: 'app/views/profile.html',
            controller: 'ProfileController'
        })
        .when('/academic-records', {
            templateUrl: 'app/views/academic-records.html',
            controller: 'AcademicRecordsController'
        })
        .when('/career-milestones', {
            templateUrl: 'app/views/career-milestones.html',
            controller: 'CareerMilestonesController'
        })
        .when('/calendar', {
            templateUrl: 'app/views/calendar.html',
            controller: 'CalendarController'
        })
        .when('/events', {
            templateUrl: 'app/views/events.html',
            controller: 'EventsController'
        })
        .when('/event-details/:eventId', {
            templateUrl: 'app/views/event-details.html',
            controller: 'EventDetailsController'
        })
        .when('/directory', {
            templateUrl: 'app/views/directory.html',
            controller: 'DirectoryController'
        })
        .when('/chat', {
            templateUrl: 'app/views/chat.html',
            controller: 'ChatController'
        })
        .otherwise({
            redirectTo: '/login'
        });

    // Configure Material Theme
    $mdThemingProvider.theme('default')
        .primaryPalette('blue')
        .accentPalette('orange');
}]);

// Run block - initialize app state
alumniApp.run(['$rootScope', '$location', 'AuthService', function($rootScope, $location, AuthService) {
    
    // Check authentication on route change
    $rootScope.$on('$routeChangeStart', function(event, next, current) {
        var isLoggedIn = AuthService.isLoggedIn();
        var isLoginPage = next.$$route && (next.$$route.originalPath === '/login' || next.$$route.originalPath === '/signup');
        
        if (!isLoggedIn && !isLoginPage) {
            $location.path('/login');
        }
    });
}]);
