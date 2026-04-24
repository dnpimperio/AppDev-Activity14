// Calendar Controller
alumniApp.controller('CalendarController', ['$scope', '$location', 'DataService', function($scope, $location, DataService) {
    
    // Initialize calendar
    $scope.currentDate = new Date(2026, 1, 14); // February 14, 2026
    $scope.selectedEvent = null;
    $scope.showEventModal = false;
    $scope.sidebarOpen = false;
    
    // All events data
    $scope.allEvents = [
        {
            id: 1,
            title: "Valentine's Alumni Mixer",
            date: new Date(2026, 1, 14),
            time: "6:00 PM",
            location: "Abreeza Mall Events Hall",
            description: "Meet fellow alumni and build connections",
            type: "Event",
            typeColor: "#10b981"
        },
        {
            id: 2,
            title: "Career Services Workshop",
            date: new Date(2026, 1, 20),
            time: "10:00 AM",
            location: "Zoom",
            description: "Learn career development strategies and networking tips",
            type: "Event",
            typeColor: "#10b981"
        },
        {
            id: 3,
            title: "Foundation Day",
            date: new Date(2026, 1, 25),
            time: "All Day",
            location: "Campus",
            description: "Celebrate our institution's founding",
            type: "Holiday",
            typeColor: "#ef4444"
        },
        {
            id: 4,
            title: "Homecoming Registration Deadline",
            date: new Date(2026, 1, 10),
            time: "11:59 PM",
            location: "Online",
            description: "Register for the upcoming homecoming event",
            type: "Deadline",
            typeColor: "#f59e0b"
        },
        {
            id: 5,
            title: "Monthly Alumni Meeting",
            date: new Date(2026, 1, 5),
            time: "3:00 PM",
            location: "Zoom",
            description: "Monthly meeting with alumni leadership",
            type: "Meeting",
            typeColor: "#3b82f6"
        },
        {
            id: 6,
            title: "Campus Tour",
            date: new Date(2026, 1, 18),
            time: "2:00 PM",
            location: "Main Campus",
            description: "Virtual campus tour for interested alumni",
            type: "Event",
            typeColor: "#10b981"
        }
    ];
    
    // Get events for current month
    $scope.getEventsForMonth = function() {
        var year = $scope.currentDate.getFullYear();
        var month = $scope.currentDate.getMonth();
        
        return $scope.allEvents.filter(function(event) {
            return event.date.getFullYear() === year && 
                   event.date.getMonth() === month;
        }).sort(function(a, b) {
            return a.date - b.date;
        });
    };
    
    // Get event markers for calendar
    $scope.getEventMarkers = function() {
        var markers = {};
        var year = $scope.currentDate.getFullYear();
        var month = $scope.currentDate.getMonth();
        
        $scope.allEvents.forEach(function(event) {
            if (event.date.getFullYear() === year && 
                event.date.getMonth() === month) {
                var day = event.date.getDate();
                if (!markers[day]) {
                    markers[day] = [];
                }
                markers[day].push(event.type);
            }
        });
        
        return markers;
    };
    
    // Get days in month
    $scope.getDaysInMonth = function() {
        return new Date($scope.currentDate.getFullYear(), 
                       $scope.currentDate.getMonth() + 1, 0).getDate();
    };
    
    // Get first day of month (0 = Sunday)
    $scope.getFirstDayOfMonth = function() {
        return new Date($scope.currentDate.getFullYear(), 
                       $scope.currentDate.getMonth(), 1).getDay();
    };
    
    // Generate calendar grid
    $scope.generateCalendarGrid = function() {
        var grid = [];
        var daysInMonth = $scope.getDaysInMonth();
        var firstDay = $scope.getFirstDayOfMonth();
        var markers = $scope.getEventMarkers();
        
        var week = [];
        
        // Fill first week with empty cells
        for (var i = 0; i < firstDay; i++) {
            week.push(null);
        }
        
        // Fill days of month
        for (var day = 1; day <= daysInMonth; day++) {
            week.push({
                day: day,
                events: markers[day] || [],
                hasEvent: markers[day] ? true : false
            });
            
            if (week.length === 7) {
                grid.push(week);
                week = [];
            }
        }
        
        // Fill remaining cells
        if (week.length > 0) {
            while (week.length < 7) {
                week.push(null);
            }
            grid.push(week);
        }
        
        return grid;
    };
    
    // Navigate months
    $scope.previousMonth = function() {
        $scope.currentDate.setMonth($scope.currentDate.getMonth() - 1);
        $scope.currentDate = new Date($scope.currentDate);
    };
    
    $scope.nextMonth = function() {
        $scope.currentDate.setMonth($scope.currentDate.getMonth() + 1);
        $scope.currentDate = new Date($scope.currentDate);
    };
    
    // Get formatted month and year
    $scope.getMonthYear = function() {
        var months = ['January', 'February', 'March', 'April', 'May', 'June',
                     'July', 'August', 'September', 'October', 'November', 'December'];
        return months[$scope.currentDate.getMonth()] + ' ' + $scope.currentDate.getFullYear();
    };
    
    // Show event details modal
    $scope.showEventDetails = function(event) {
        $scope.selectedEvent = event;
        $scope.showEventModal = true;
    };
    
    // Close event modal
    $scope.closeEventModal = function() {
        $scope.showEventModal = false;
        $scope.selectedEvent = null;
    };
    
    // Get event color by type
    $scope.getEventColor = function(type) {
        var colors = {
            'Event': '#10b981',
            'Deadline': '#f59e0b',
            'Holiday': '#ef4444',
            'Meeting': '#3b82f6'
        };
        return colors[type] || '#666';
    };
    
    // Get all event types
    $scope.eventTypes = [
        { name: 'Event', color: '#10b981' },
        { name: 'Deadline', color: '#f59e0b' },
        { name: 'Holiday', color: '#ef4444' },
        { name: 'Meeting', color: '#3b82f6' }
    ];
    
    // Sidebar functions
    $scope.toggleSidebar = function() {
        $scope.sidebarOpen = !$scope.sidebarOpen;
    };
    
    $scope.closeSidebar = function() {
        $scope.sidebarOpen = false;
    };
    
    // Navigate to events page
    $scope.goToEvents = function() {
        $location.path('/events');
    };
}]);
