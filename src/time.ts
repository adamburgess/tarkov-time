// 1 second real time = 7 seconds tarkov time
const tarkovRatio = 7;

export function hrs(num: number) {
    return 1000 * 60 * 60 * num;
}

export function realTimeToTarkovTime(time: Date, left: boolean) {
    // tarkov time moves at 7 seconds per second.
    // 00:00:00 on the left clock equals unix 0. The right clock is 12 hours ahead.
    // (the game used to be shifted by a further 3 hours - MSK, UTC+3 - but no longer is)
    // therefore, to convert real time to tarkov time,
    // tarkov time = real time * 7 % 24 hr

    const oneDay = hrs(24);

    const offset = left ? 0 : hrs(12);
    const tarkovTime = new Date((offset + (time.getTime() * tarkovRatio)) % oneDay);
    return tarkovTime;
}

export function timeUntilRelative(until: number, left: boolean, date: Date) {
    const tarkovTime = realTimeToTarkovTime(date, left);
    if (until < tarkovTime.getTime()) until += hrs(24);

    const diffTarkov = until - tarkovTime.getTime();
    const diffRT = diffTarkov / tarkovRatio;

    return diffRT;
}
