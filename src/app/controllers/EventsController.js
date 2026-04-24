// Events Controller
alumniApp.controller('EventsController', ['$scope', '$location', 'DataService', function($scope, $location, DataService) {
    $scope.activeTab = 'upcoming';
    $scope.searchQuery = '';
    $scope.sidebarOpen = false;
    
    // Upcoming Events
    $scope.upcomingEvents = [
        {
            id: 1,
            title: 'AdDU Alumni Grand Homecoming 2026',
            description: 'Reconnect with batchmates and celebrate decades of Atenean excellence. Featuring a mass, campus tour, cultural show, and grand dinner.',
            date: new Date(2026, 2, 15),
            time: 'All Day',
            location: 'Onsite',
            image: 'https://via.placeholder.com/600x300/1e3a8a/ffffff?text=Homecoming+2026',
            featured: true,
            going: 348,
            type: 'Event'
        },
        {
            id: 2,
            title: 'Career Networking Mixer',
            description: 'An evening of professional networking with alumni across industries. Light refreshments and career discussions.',
            date: new Date(2026, 2, 28),
            time: '6:00 PM - 9:00 PM',
            location: 'Abreeza Mall, Davao City',
            image: 'https://via.placeholder.com/600x300/10b981/ffffff?text=Career+Mixer',
            featured: false,
            going: 120,
            type: 'Event'
        }
    ];
    
    // Past Events
    $scope.pastEvents = [
        {
            id: 3,
            title: 'AdDU Alumni Homecoming 2025',
            description: 'A day of reconnecting with fellow Ateneians — featuring a thanksgiving mass, campus heritage walk, and networking lunch.',
            date: new Date(2025, 2, 22),
            time: '9:00 AM - 6:00 PM',
            location: 'Finster Auditorium, AdDU Campus',
            image: 'https://via.placeholder.com/600x300/1e3a8a/ffffff?text=Homecoming+2025',
            attended: true,
            attended_count: 420,
            type: 'Event'
        },
        {
            id: 4,
            title: 'Tech Career Summit 2025',
            description: 'Industry leaders shared insights on tech career paths, with booths from major companies recruiting Atenean graduates.',
            date: new Date(2025, 0, 18),
            time: '10:00 AM - 4:00 PM',
            location: 'SMX Convention Center, Davao',
            image: 'https://via.placeholder.com/600x300/3b82f6/ffffff?text=Tech+Summit',
            attended: true,
            attended_count: 215,
            type: 'Event'
        }
    ];
    
    // Teaching Events
    $scope.teachingEvents = [
        {
            id: 5,
            title: 'Find a Mentor',
            description: 'Connect with experienced alumni who can guide your career journey.',
            isMentorCard: true,
            icon: '👥'
        },
        {
            id: 6,
            title: 'Guest Lecture Program — CS Dept.',
            description: 'Share your industry experience with current CS students. The department invites alumni to deliver a guest lecture.',
            date: new Date(2026, 3, 12),
            time: '10:00 AM - 12:00 PM',
            location: 'Room 301, Jubilee Building',
            image: 'https://via.placeholder.com/600x300/d97706/ffffff?text=Guest+Lecture',
            featured: false,
            going: 40,
            type: 'Teaching',
            buttonColor: 'orange'
        },
        {
            id: 7,
            title: 'Online Mentorship Matching',
            description: 'Become a mentor for graduating students. Get matched with mentees based on industry and interests.',
            date: new Date(2026, 3, 15),
            time: 'Open enrollment',
            location: 'Virtual — Google Meet',
            image: 'https://via.placeholder.com/600x300/10b981/ffffff?text=Mentorship',
            featured: false,
            going: 89,
            type: 'Teaching'
        }
    ];
    
    // Seminars Events
    $scope.seminarsEvents = [
        {
            id: 8,
            title: 'Alumni Leadership Summit 2026',
            description: 'Annual summit bringing together alumni leaders to discuss trends and opportunities in various industries.',
            date: new Date(2026, 4, 10),
            time: '8:00 AM - 5:00 PM',
            location: 'Onsite - Main Auditorium',
            image: 'https://via.placeholder.com/600x300/7c3aed/ffffff?text=Leadership+Summit',
            featured: false,
            going: 256,
            type: 'Seminar'
        },
        {
            id: 9,
            title: 'Entrepreneurship for Alumni Workshop',
            description: 'Learn strategies for launching and scaling your startup. Hear from successful Atenean entrepreneurs.',
            date: new Date(2026, 4, 22),
            time: '2:00 PM - 5:00 PM',
            location: 'Davao City - Innovation Hub',
            image: 'https://via.placeholder.com/600x300/f59e0b/ffffff?text=Entrepreneurship',
            featured: false,
            going: 145,
            type: 'Seminar'
        }
    ];
    
    // Directory Alumni
    $scope.directoryAlumni = [
        {
            id: 1,
            name: 'Maria Santos',
            batch: '2018',
            degree: 'BS Accountancy',
            position: 'Senior Auditor',
            company: 'SGV & Co',
            location: 'Davao City',
            avatar: 'MS',
            connected: false
        },
        {
            id: 2,
            name: 'Carlos Reye',
            batch: '2016',
            degree: 'BS Computer Science',
            position: 'Software Engineer',
            company: 'Accenture',
            location: 'Makati City',
            avatar: 'CR',
            connected: false
        },
        {
            id: 3,
            name: 'Angela Lima',
            batch: '2020',
            degree: 'AB Communication',
            position: 'Marketing Manager',
            company: 'Globe Telecom',
            location: 'Taguig City',
            avatar: 'AL',
            connected: false
        },
        {
            id: 4,
            name: 'Patrick Gomez',
            batch: '2015',
            degree: 'BS Nursing',
            position: 'Charge Nurse',
            company: 'SPM Medical Center',
            location: 'Davao City',
            avatar: 'PG',
            connected: false
        },
        {
            id: 5,
            name: 'Jessica Wong',
            batch: '2017',
            degree: 'BS Information Technology',
            position: 'IT Manager',
            company: 'Mindanao Development',
            location: 'Cagayan de Oro',
            avatar: 'JW',
            connected: false
        },
        {
            id: 6,
            name: 'Robert Torres',
            batch: '2014',
            degree: 'BS Civil Engineering',
            position: 'Project Manager',
            company: 'DMCI Homes',
            location: 'Davao City',
            avatar: 'RT',
            connected: false
        }
    ];
    
    // Get filtered events based on active tab and search
    $scope.getFilteredEvents = function() {
        var events;
        
        if ($scope.activeTab === 'upcoming') {
            events = $scope.upcomingEvents;
        } else if ($scope.activeTab === 'past') {
            events = $scope.pastEvents;
        } else if ($scope.activeTab === 'teaching') {
            events = $scope.teachingEvents;
        } else if ($scope.activeTab === 'seminars') {
            events = $scope.seminarsEvents;
        } else {
            events = [];
        }
        
        if ($scope.searchQuery) {
            return events.filter(function(event) {
                return event.title.toLowerCase().indexOf($scope.searchQuery.toLowerCase()) > -1 ||
                       (event.description && event.description.toLowerCase().indexOf($scope.searchQuery.toLowerCase()) > -1);
            });
        }
        
        return events;
    };
    
    // Get featured event
    $scope.getFeaturedEvent = function() {
        if ($scope.activeTab === 'upcoming') {
            return $scope.upcomingEvents.find(function(e) { return e.featured; });
        }
        return null;
    };
    
    // Tab navigation
    $scope.selectTab = function(tab) {
        $scope.activeTab = tab;
        $scope.searchQuery = '';
    };
    
    // Directory functions
    $scope.connectWithAlumni = function(alumni) {
        if (!alumni.connected) {
            alumni.connected = true;
        }
    };
    
    $scope.getAlumni = function() {
        return $scope.directoryAlumni;
    };
    
    // Expose alumni directly to scope for ng-repeat
    $scope.alumni = $scope.directoryAlumni;
    
    $scope.getAlumniCount = function() {
        return $scope.directoryAlumni.length;
    };
    
    // Sidebar functions
    $scope.toggleSidebar = function() {
        $scope.sidebarOpen = !$scope.sidebarOpen;
    };
    
    $scope.closeSidebar = function() {
        $scope.sidebarOpen = false;
    };
    
    // Navigate back
    $scope.goBack = function() {
        $location.path('/dashboard');
    };
}]);
