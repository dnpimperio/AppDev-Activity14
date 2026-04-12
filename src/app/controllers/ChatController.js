// Chat Controller
alumniApp.controller('ChatController', ['$scope', 'DataService',
function($scope, DataService) {
    
    $scope.chatThreads = DataService.getChatThreads();
    $scope.selectedThread = null;
    $scope.messageText = '';
    
    // Sample messages for first thread
    $scope.messages = [
        { from: 'Sarah Chen', message: 'Hey everyone! Is anyone planning to attend the tech panel?', time: '2:15 PM' },
        { from: 'Michael Johnson', message: 'I\'m definitely going! It should be great.', time: '2:18 PM' },
        { from: 'You', message: 'Count me in too!', time: '2:20 PM', isOwn: true }
    ];
    
    $scope.selectThread = function(thread) {
        $scope.selectedThread = thread;
        thread.unread = 0;
    };
    
    $scope.sendMessage = function() {
        if ($scope.messageText.trim()) {
            $scope.messages.push({
                from: 'You',
                message: $scope.messageText,
                time: new Date().toLocaleTimeString(),
                isOwn: true
            });
            $scope.messageText = '';
        }
    };
}]);
