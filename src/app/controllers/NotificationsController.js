// Notifications Controller
alumniApp.controller('NotificationsController', ['$scope', 'DataService',
function($scope, DataService) {
    $scope.notifications = DataService.getNotifications();
    
    // Map notification types to icons and colors
    $scope.getNotificationIcon = function(type) {
        var icons = {
            'event': { emoji: '📅', color: '#3B82F6' },
            'document': { emoji: '📄', color: '#A855F7' },
            'job': { emoji: '💼', color: '#10B981' },
            'scholarship': { emoji: '🔔', color: '#F97316' },
            'announcement': { emoji: '📢', color: '#EC4899' },
            'profile': { emoji: '💡', color: '#FBBF24' }
        };
        return icons[type] || icons['announcement'];
    };
    
    $scope.getUnreadCount = function() {
        return $scope.notifications.filter(function(n) { return !n.read; }).length;
    };
    
    $scope.markAsRead = function(notification) {
        notification.read = true;
    };
    
    $scope.markAllAsRead = function() {
        $scope.notifications.forEach(function(notification) {
            notification.read = true;
        });
    };
    
    $scope.deleteNotification = function(index) {
        $scope.notifications.splice(index, 1);
    };
    
    $scope.getTimeAgo = function(date) {
        var now = new Date();
        var diff = now - date;
        var seconds = Math.floor(diff / 1000);
        var minutes = Math.floor(seconds / 60);
        var hours = Math.floor(minutes / 60);
        var days = Math.floor(hours / 24);
        
        if (seconds < 60) return 'just now';
        if (minutes < 60) return minutes + 'm ago';
        if (hours < 24) return hours + 'h ago';
        if (days < 7) return days + 'd ago';
        
        return date.toLocaleDateString();
    };
}]);
