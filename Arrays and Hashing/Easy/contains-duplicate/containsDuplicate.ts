function containsDuplicateUnique(nums: number[]): boolean {
    const ship:{[keys:string]: number} = {}

    for(let i = 0; i<nums.length; i++) {
        if(ship[nums[i]] || ship[nums[i]] == 0 ) {
            return true
        }
        ship[nums[i]] = i

    }
    return false
};