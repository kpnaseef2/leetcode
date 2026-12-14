/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} n
 * @return {ListNode}
 */
var removeNthFromEnd = function(head, n) {
    let dummy = new ListNode(0);
    dummy.next = head;

    let temp = dummy;
    let count = 0;

    while (temp.next !== null) {
        count++;
        temp = temp.next;
    }

    let position = count - n;
    temp = dummy;

    for (let i = 0; i < position; i++) {
        temp = temp.next;
    }

    temp.next = temp.next.next;

    return dummy.next;
};