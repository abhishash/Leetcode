/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} k
 * @return {ListNode}
 */
var rotateRight = function (head, k) {
    if (!head || !head.next || k === 0) {
        return head;
    }

    let current = head;
    let length = 1;
    while (current.next) {
        current = current.next;
        length++;
    }

    k = k % length;

    if (k == 0) {
        return head;
    }
    current.next = head;
    const steps = length - k;
    let newTail = head;
    for (let i = 1; i < steps; i++) {
        newTail = newTail.next;
    }

    const newHead = newTail.next;
    newTail.next = null;

    return newHead;

};
