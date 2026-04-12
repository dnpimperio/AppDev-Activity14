// Directory Controller
alumniApp.controller('DirectoryController', ['$scope', 'DataService',
function($scope, DataService) {
    
    $scope.allAlumni = DataService.getAlumni();
    $scope.searchText = '';
    $scope.selectedFilter = 'all';
    
    $scope.getFilteredAlumni = function() {
        var filtered = $scope.allAlumni;
        
        // Apply text search
        if ($scope.searchText) {
            filtered = filtered.filter(function(alumni) {
                return alumni.name.toLowerCase().includes($scope.searchText.toLowerCase()) ||
                       alumni.company.toLowerCase().includes($scope.searchText.toLowerCase());
            });
        }
        
        return filtered;
    };
    
    $scope.contactAlumni = function(alumni) {
        alert('Contacting ' + alumni.name + '...');
    };
    
    $scope.viewProfile = function(alumni) {
        alert('Viewing profile for ' + alumni.name);
    };
}]);
