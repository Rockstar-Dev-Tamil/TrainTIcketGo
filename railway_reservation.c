#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_TRAINS 5
#define MAX_SEATS 50

typedef struct Train {
    int train_number;
    char train_name[50];
    char source[30];
    char destination[30];
    int total_seats;
    int available_seats;
    float fare;
} Train;

typedef struct Booking {
    int pnr;
    char passenger_name[50];
    int age;
    int train_number;
    int seat_number;
    struct Booking *next;
} Booking;

Train trains[MAX_TRAINS];
Booking *head = NULL;
int pnr_counter = 1000;
int total_trains = 0;
int seat_occupied[MAX_TRAINS][MAX_SEATS] = {0};

void initialize_trains() {
    trains[0] = (Train){101, "Rajdhani Express", "Delhi", "Mumbai", 50, 50, 1500.0};
    trains[1] = (Train){102, "Shatabdi Express", "Delhi", "Chandigarh", 50, 50, 800.0};
    trains[2] = (Train){103, "Duronto Express", "Kolkata", "Delhi", 50, 50, 1200.0};
    trains[3] = (Train){104, "Garib Rath", "Mumbai", "Bangalore", 50, 50, 900.0};
    trains[4] = (Train){105, "Jan Shatabdi", "Chennai", "Hyderabad", 50, 50, 600.0};
    total_trains = 5;
    
    for (int i = 0; i < MAX_TRAINS; i++) {
        for (int j = 0; j < MAX_SEATS; j++) {
            seat_occupied[i][j] = 0;
        }
    }
}

void display_trains() {
    printf("\n========== AVAILABLE TRAINS ==========\n");
    printf("%-8s %-25s %-15s %-15s %-10s %-10s\n", 
           "Train No", "Train Name", "Source", "Destination", "Seats", "Fare");
    printf("================================================================\n");
    
    for (int i = 0; i < total_trains; i++) {
        printf("%-8d %-25s %-15s %-15s %-10d Rs.%-7.2f\n",
               trains[i].train_number,
               trains[i].train_name,
               trains[i].source,
               trains[i].destination,
               trains[i].available_seats,
               trains[i].fare);
    }
    printf("======================================\n\n");
}

int find_train_index(int train_number) {
    for (int i = 0; i < total_trains; i++) {
        if (trains[i].train_number == train_number) {
            return i;
        }
    }
    return -1;
}

void book_ticket() {
    int train_number, age;
    char passenger_name[50];
    
    display_trains();
    
    printf("Enter Train Number to book: ");
    scanf("%d", &train_number);
    
    int train_idx = find_train_index(train_number);
    
    if (train_idx == -1) {
        printf("\nError: Train not found!\n");
        return;
    }
    
    if (trains[train_idx].available_seats <= 0) {
        printf("\nSorry! No seats available on this train.\n");
        return;
    }
    
    printf("Enter Passenger Name: ");
    scanf(" %49[^\n]", passenger_name);
    printf("Enter Age: ");
    scanf("%d", &age);
    
    Booking *new_booking = (Booking *)malloc(sizeof(Booking));
    if (new_booking == NULL) {
        printf("\nMemory allocation failed!\n");
        return;
    }
    
    int seat_num = -1;
    for (int i = 0; i < trains[train_idx].total_seats; i++) {
        if (seat_occupied[train_idx][i] == 0) {
            seat_num = i + 1;
            seat_occupied[train_idx][i] = 1;
            break;
        }
    }
    
    if (seat_num == -1) {
        printf("\nError: No available seats (internal error)!\n");
        free(new_booking);
        return;
    }
    
    new_booking->pnr = pnr_counter++;
    strcpy(new_booking->passenger_name, passenger_name);
    new_booking->age = age;
    new_booking->train_number = train_number;
    new_booking->seat_number = seat_num;
    new_booking->next = NULL;
    
    if (head == NULL) {
        head = new_booking;
    } else {
        Booking *temp = head;
        while (temp->next != NULL) {
            temp = temp->next;
        }
        temp->next = new_booking;
    }
    
    trains[train_idx].available_seats--;
    
    printf("\n========== BOOKING SUCCESSFUL ==========\n");
    printf("PNR Number: %d\n", new_booking->pnr);
    printf("Passenger: %s (Age: %d)\n", new_booking->passenger_name, new_booking->age);
    printf("Train: %s (%d)\n", trains[train_idx].train_name, train_number);
    printf("Route: %s -> %s\n", trains[train_idx].source, trains[train_idx].destination);
    printf("Seat Number: %d\n", new_booking->seat_number);
    printf("Fare: Rs. %.2f\n", trains[train_idx].fare);
    printf("========================================\n\n");
}

void cancel_ticket() {
    int pnr;
    
    if (head == NULL) {
        printf("\nNo bookings found!\n");
        return;
    }
    
    printf("Enter PNR Number to cancel: ");
    scanf("%d", &pnr);
    
    Booking *temp = head;
    Booking *prev = NULL;
    
    while (temp != NULL && temp->pnr != pnr) {
        prev = temp;
        temp = temp->next;
    }
    
    if (temp == NULL) {
        printf("\nPNR not found!\n");
        return;
    }
    
    int train_idx = find_train_index(temp->train_number);
    
    if (train_idx != -1) {
        trains[train_idx].available_seats++;
        seat_occupied[train_idx][temp->seat_number - 1] = 0;
    }
    
    if (prev == NULL) {
        head = temp->next;
    } else {
        prev->next = temp->next;
    }
    
    printf("\n========== CANCELLATION SUCCESSFUL ==========\n");
    printf("PNR %d cancelled successfully!\n", pnr);
    printf("Refund will be processed for Rs. %.2f\n", trains[train_idx].fare);
    printf("=============================================\n\n");
    
    free(temp);
}

void view_bookings() {
    if (head == NULL) {
        printf("\nNo bookings found!\n");
        return;
    }
    
    printf("\n========== ALL BOOKINGS ==========\n");
    printf("%-8s %-25s %-6s %-12s %-8s\n", "PNR", "Passenger", "Age", "Train No", "Seat");
    printf("====================================================================\n");
    
    Booking *temp = head;
    while (temp != NULL) {
        printf("%-8d %-25s %-6d %-12d %-8d\n",
               temp->pnr,
               temp->passenger_name,
               temp->age,
               temp->train_number,
               temp->seat_number);
        temp = temp->next;
    }
    printf("==================================\n\n");
}

void search_booking() {
    int pnr;
    
    if (head == NULL) {
        printf("\nNo bookings found!\n");
        return;
    }
    
    printf("Enter PNR Number to search: ");
    scanf("%d", &pnr);
    
    Booking *temp = head;
    while (temp != NULL) {
        if (temp->pnr == pnr) {
            int train_idx = find_train_index(temp->train_number);
            
            printf("\n========== BOOKING DETAILS ==========\n");
            printf("PNR: %d\n", temp->pnr);
            printf("Passenger: %s\n", temp->passenger_name);
            printf("Age: %d\n", temp->age);
            printf("Train: %s (%d)\n", trains[train_idx].train_name, temp->train_number);
            printf("Route: %s -> %s\n", trains[train_idx].source, trains[train_idx].destination);
            printf("Seat Number: %d\n", temp->seat_number);
            printf("Fare: Rs. %.2f\n", trains[train_idx].fare);
            printf("=====================================\n\n");
            return;
        }
        temp = temp->next;
    }
    
    printf("\nPNR not found!\n");
}

void free_all_bookings() {
    Booking *temp;
    while (head != NULL) {
        temp = head;
        head = head->next;
        free(temp);
    }
}

int main() {
    int choice;
    
    initialize_trains();
    
    printf("\n");
    printf("====================================================\n");
    printf("   RAILWAY RESERVATION SYSTEM (DSA Implementation)\n");
    printf("====================================================\n");
    
    while (1) {
        printf("\n--- MAIN MENU ---\n");
        printf("1. Display Available Trains\n");
        printf("2. Book Ticket\n");
        printf("3. Cancel Ticket\n");
        printf("4. View All Bookings\n");
        printf("5. Search Booking by PNR\n");
        printf("6. Exit\n");
        printf("Enter your choice: ");
        scanf("%d", &choice);
        
        switch (choice) {
            case 1:
                display_trains();
                break;
            case 2:
                book_ticket();
                break;
            case 3:
                cancel_ticket();
                break;
            case 4:
                view_bookings();
                break;
            case 5:
                search_booking();
                break;
            case 6:
                printf("\nThank you for using Railway Reservation System!\n");
                free_all_bookings();
                exit(0);
            default:
                printf("\nInvalid choice! Please try again.\n");
        }
    }
    
    return 0;
}
