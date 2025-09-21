/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
            const ship = {}
        for (let i = 0; i <=nums.length; i++) {
            console.log(ship,ship[nums[i]])
            if(ship[nums[i]] || ship[nums[i]] == 0){
                console.log('here')
                return true
            }
            ship[nums[i]] = i
        }
        return false
};

// for other array and hashing problems consider sorting the array in order 