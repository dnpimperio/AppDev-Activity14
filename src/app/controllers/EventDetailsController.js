// Event Details Controller
alumniApp.controller('EventDetailsController', ['$scope', '$routeParams', 'DataService', '$location', function($scope, $routeParams, DataService, $location) {
    
    $scope.event = DataService.getEventById($routeParams.eventId);
    
    if (!$scope.event) {
        $location.path('/events');
        return;
    }
    
    $scope.register = function() {
        if (!$scope.event.userRegistered) {
            $scope.event.registered += 1;
            $scope.event.userRegistered = true;
            alert('Successfully registered for ' + $scope.event.title);
        } else {
            alert('You are already registered for this event');
        }
    };
    
    $scope.backToEvents = function() {
        $location.path('/events');
    };
}]);
