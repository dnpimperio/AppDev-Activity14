// News Controller
alumniApp.controller('NewsController', ['$scope', 'DataService', '$location',
function($scope, DataService, $location) {
    var allNews = DataService.getNews();
    $scope.allNews = allNews;
    
    // Category tabs
    $scope.categories = ['All News', 'University', 'Alumni', 'Achievements'];
    
    // Featured stories (first 2 news items marked as featured)
    $scope.featuredStories = allNews.filter(function(news) { 
        return news.featured; 
    }).slice(0, 2);
    
    // All news list
    $scope.newsList = allNews;
    
    $scope.readMore = function(newsItem) {
        // Navigate to news details or external link
        $location.path('/news/' + newsItem.id);
    };
}]);
