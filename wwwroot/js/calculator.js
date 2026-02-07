$(document).ready(function() {
    const hourlyRate = 35.00;

    $('#calculateBtn').click(function() {
        // Clear previous error message
        $('#error-message').text('');
        $('#total').val('');

        // Get the hours value
        var hours = $('#hours').val();

        // Validation: Check if input is empty
        if (hours === '' || hours === null) {
            $('#error-message').text('Please enter the number of hours.');
            return;
        }

        // Convert to number
        hours = parseFloat(hours);

        // Validation: Check if it's a valid positive number
        if (isNaN(hours) || hours <= 0) {
            $('#error-message').text('Please enter a positive number.');
            return;
        }

        // Calculate total
        var total = hours * hourlyRate;

        // Display the result
        $('#total').val('$' + total.toFixed(2));
    });

    // Allow Enter key to trigger calculation
    $('#hours').keypress(function(e) {
        if (e.which === 13) { // Enter key
            $('#calculateBtn').click();
        }
    });

    // Clear error message when user starts typing
    $('#hours').on('input', function() {
        $('#error-message').text('');
    });
});
