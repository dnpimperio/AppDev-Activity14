// Dashboard Controller
alumniApp.controller('DashboardController', ['$scope', 'AuthService', 'DataService', '$location', function($scope, AuthService, DataService, $location) {
    
    $scope.currentUser = AuthService.getCurrentUser();
    
    // Compute initials from currentUser name
    if ($scope.currentUser && $scope.currentUser.name) {
        var parts = $scope.currentUser.name.split(' ');
        $scope.currentUser.initials = (parts[0].charAt(0) + (parts[1] ? parts[1].charAt(0) : '')).toUpperCase();
        $scope.currentUser.firstName = parts[0];
    }
    
    $scope.sidebarOpen = false;
    $scope.notificationsOpen = false;
    
    // Toggle sidebar
    $scope.toggleSidebar = function() {
        $scope.sidebarOpen = !$scope.sidebarOpen;
        $scope.notificationsOpen = false;
    };
    
    // Close sidebar
    $scope.closeSidebar = function() {
        $scope.sidebarOpen = false;
    };
    
    // Toggle notifications modal
    $scope.toggleNotifications = function() {
        $scope.notificationsOpen = !$scope.notificationsOpen;
    };
    
    // Close notifications
    $scope.closeNotifications = function() {
        $scope.notificationsOpen = false;
    };
    
    // Navigate and close sidebar
    $scope.navigate = function(path) {
        $scope.closeSidebar();
        $location.path(path);
    };
    
    // Get notifications
    $scope.notifications = DataService.getNotifications();
    
    // Get upcoming events
    $scope.upcomingEvents = [
        {
            title: "Valentine's Alumni Mixer",
            date: new Date(2026, 1, 14),
            time: "6:00 PM",
            location: "Abreeza Mall"
        },
        {
            title: "Career Services Workshop",
            date: new Date(2026, 1, 20),
            time: "10:00 AM",
            location: "Zoom"
        },
        {
            title: "Homecoming 2026",
            date: new Date(2026, 2, 15),
            time: "All Day",
            location: "Campus"
        }
    ];
    
    // Get recent news
    $scope.recentNews = [
        {
            title: "Alumni Spotlight: Success Stories",
            excerpt: "Celebrating our graduates making an impact in their industries...",
            category: "Alumni",
            date: new Date(2026, 3, 10)
        },
        {
            title: "New Mentorship Program Launches",
            excerpt: "Connect with experienced alumni through our new structured mentoring program...",
            category: "University",
            date: new Date(2026, 3, 5)
        },
        {
            title: "Scholarship Opportunities Available",
            excerpt: "Several internship and scholarship opportunities now available for current students...",
            category: "Achievements",
            date: new Date(2026, 2, 28)
        }
    ];
    
    // Profile strength (demo value)
    $scope.profileStrength = 75;
    
    // Quick actions
    $scope.quickActions = [
        { title: 'Events', icon: '📅', description: 'Find alumni events', count: 2, link: '/events' },
        { title: 'Documents', icon: '📄', description: 'Request documents', count: 3, link: '/notifications' },
        { title: 'Jobs', icon: '💼', description: 'Browse job board', count: 2, link: '/directory' },
        { title: 'Donate', icon: '❤️', description: 'Support the university', count: 0, link: '/profile' }
    ];
    
    // Notification helper functions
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
    
    $scope.logout = function() {
        AuthService.logout();
        $location.path('/login');
    };
}]);
